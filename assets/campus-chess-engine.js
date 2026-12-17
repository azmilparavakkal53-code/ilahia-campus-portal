(() => {
  'use strict';
  const knightSteps = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  const kingSteps = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const inside = (row,col) => row >= 0 && row < 8 && col >= 0 && col < 8;
  const sideOf = piece => !piece ? '' : piece === piece.toUpperCase() ? 'w' : 'b';
  const initial = () => ({ board: [...'rnbqkbnr'+'pppppppp'+'        '+'        '+'        '+'        '+'PPPPPPPP'+'RNBQKBNR'].map(piece => piece === ' ' ? '' : piece), turn:'w', castling:'KQkq', ep:-1, halfmove:0, fullmove:1 });
  const copy = p => ({ ...p, board:p.board.slice() });
  function squareName(index) { return 'abcdefgh'[index % 8] + (8 - Math.floor(index / 8)); }
  function kingIndex(board, side) { return board.indexOf(side === 'w' ? 'K' : 'k'); }
  function attacked(board, target, bySide) {
    const row=Math.floor(target/8), col=target%8, pawn=bySide==='w'?'P':'p', knight=bySide==='w'?'N':'n', king=bySide==='w'?'K':'k';
    const pawnSourceRow=row+(bySide==='w'?1:-1);
    for(const dc of [-1,1]) if(inside(pawnSourceRow,col+dc)&&board[pawnSourceRow*8+col+dc]===pawn)return true;
    for(const [dr,dc] of knightSteps){const r=row+dr,c=col+dc;if(inside(r,c)&&board[r*8+c]===knight)return true;}
    for(const [dr,dc] of kingSteps){const r=row+dr,c=col+dc;if(inside(r,c)&&board[r*8+c]===king)return true;}
    const rays=[[-1,0,'rq'],[1,0,'rq'],[0,-1,'rq'],[0,1,'rq'],[-1,-1,'bq'],[-1,1,'bq'],[1,-1,'bq'],[1,1,'bq']];
    for(const [dr,dc,types] of rays){let r=row+dr,c=col+dc,distance=1;while(inside(r,c)){const piece=board[r*8+c];if(piece){if(sideOf(piece)===bySide&&types.includes(piece.toLowerCase())&&piece.toLowerCase()!=='k')return true;break;}r+=dr;c+=dc;distance++;}}
    return false;
  }
  function pseudo(position, side) {
    const board=position.board, moves=[];
    const add=(from,to,extra={})=>{const target=board[to];if(sideOf(target)===side||target?.toLowerCase()==='k')return;moves.push({from,to,...extra});};
    for(let from=0;from<64;from++){
      const piece=board[from];if(!piece||sideOf(piece)!==side)continue;
      const type=piece.toLowerCase(),row=Math.floor(from/8),col=from%8;
      if(type==='p'){
        const step=side==='w'?-1:1,start=side==='w'?6:1,promoRow=side==='w'?0:7,nextRow=row+step;
        const addPawn=(to,extra={})=>{if(nextRow===promoRow){for(const promotion of ['q','r','b','n'])add(from,to,{...extra,promotion:side==='w'?promotion.toUpperCase():promotion});}else add(from,to,extra);};
        if(inside(nextRow,col)&&!board[nextRow*8+col]){addPawn(nextRow*8+col);const doubleRow=row+2*step;if(row===start&&!board[doubleRow*8+col])add(from,doubleRow*8+col);}
        for(const dc of [-1,1]){const r=nextRow,c=col+dc;if(!inside(r,c))continue;const to=r*8+c;if(sideOf(board[to])=== (side==='w'?'b':'w'))addPawn(to);else if(to===position.ep)add(from,to,{enPassant:true});}
        continue;
      }
      if(type==='n') {for(const [dr,dc] of knightSteps){const r=row+dr,c=col+dc;if(inside(r,c))add(from,r*8+c);}continue;}
      if(type==='k'){
        for(const [dr,dc] of kingSteps){const r=row+dr,c=col+dc;if(inside(r,c))add(from,r*8+c);}
        const enemy=side==='w'?'b':'w',home=side==='w'?60:4;
        if(from===home&&!attacked(board,home,enemy)){
          const kingRight=side==='w'?'K':'k',queenRight=side==='w'?'Q':'q',rook=side==='w'?'R':'r';
          if(position.castling.includes(kingRight)&&board[home+1]===''&&board[home+2]===''&&board[home+3]===rook&&!attacked(board,home+1,enemy)&&!attacked(board,home+2,enemy))moves.push({from,to:home+2,castle:'K'});
          if(position.castling.includes(queenRight)&&board[home-1]===''&&board[home-2]===''&&board[home-3]===''&&board[home-4]===rook&&!attacked(board,home-1,enemy)&&!attacked(board,home-2,enemy))moves.push({from,to:home-2,castle:'Q'});
        }
        continue;
      }
      const directions=type==='b'?[[-1,-1],[-1,1],[1,-1],[1,1]]:type==='r'?[[-1,0],[1,0],[0,-1],[0,1]]:[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
      for(const [dr,dc] of directions){let r=row+dr,c=col+dc;while(inside(r,c)){const to=r*8+c;if(sideOf(board[to])===side)break;if(board[to]?.toLowerCase()==='k')break;add(from,to);if(board[to])break;r+=dr;c+=dc;}}
    }
    return moves;
  }
  function apply(position, move) {
    const next=copy(position),board=next.board,piece=board[move.from],side=sideOf(piece),target=board[move.to];
    board[move.from]='';
    if(move.enPassant)board[move.to+(side==='w'?8:-8)]='';
    board[move.to]=move.promotion||piece;
    if(move.castle){if(move.castle==='K'){const row=side==='w'?7:0;board[row*8+5]=board[row*8+7];board[row*8+7]='';}else{const row=side==='w'?7:0;board[row*8+3]=board[row*8];board[row*8]='';}}
    if(piece.toLowerCase()==='k')next.castling=next.castling.replace(side==='w'?'K':'k','').replace(side==='w'?'Q':'q','');
    const clearRookRight=index=>{if(index===63)next.castling=next.castling.replace('K','');if(index===56)next.castling=next.castling.replace('Q','');if(index===7)next.castling=next.castling.replace('k','');if(index===0)next.castling=next.castling.replace('q','');};
    if(piece.toLowerCase()==='r')clearRookRight(move.from);if(target.toLowerCase?.()==='r')clearRookRight(move.to);
    next.ep=piece.toLowerCase()==='p'&&Math.abs(move.to-move.from)===16?(move.to+move.from)/2:-1;
    next.halfmove=piece.toLowerCase()==='p'||target||move.enPassant?0:position.halfmove+1;
    if(side==='b')next.fullmove++;
    next.turn=side==='w'?'b':'w';return next;
  }
  function legalMoves(position, from=null) {
    const side=position.turn,king=side==='w'?'K':'k';
    return pseudo(position,side).filter(move=>{
      if(from!==null&&move.from!==from)return false;
      const next=apply(position,move),kingAt=kingIndex(next.board,king==='K'?'w':'b');
      return kingAt>=0&&!attacked(next.board,kingAt,side==='w'?'b':'w');
    });
  }
  function positionKey(position){return position.board.map(piece=>piece||'-').join('')+' '+position.turn+' '+(position.castling||'-')+' '+position.ep;}
  function insufficient(position){const pieces=position.board.map((p,i)=>({p,i})).filter(x=>x.p&&x.p.toLowerCase()!=='k');if(pieces.some(x=>'prq'.includes(x.p.toLowerCase())))return false;if(pieces.length<=1)return true;if(pieces.every(x=>x.p.toLowerCase()==='b'))return new Set(pieces.map(x=>(Math.floor(x.i/8)+x.i%8)%2)).size===1;return false;}
  function status(position,repetitions={}){const moves=legalMoves(position),check=attacked(position.board,kingIndex(position.board,position.turn),position.turn==='w'?'b':'w');if(!moves.length)return check?{over:true,result:position.turn==='w'?'Black wins by checkmate.':'White wins by checkmate.',winner:position.turn==='w'?'b':'w',checkmate:true}:{over:true,result:'Draw by stalemate.',draw:true};if(position.halfmove>=100)return{over:true,result:'Draw by the 50-move rule.',draw:true};if((repetitions[positionKey(position)]||0)>=3)return{over:true,result:'Draw by threefold repetition.',draw:true};if(insufficient(position))return{over:true,result:'Draw by insufficient material.',draw:true};return{over:false,check,moves};}
  function notation(position,move){const piece=position.board[move.from],symbol=piece.toLowerCase()==='p'?'':piece.toUpperCase(),capture=position.board[move.to]||move.enPassant?'x':'',suffix=move.promotion?'='+move.promotion.toUpperCase():'';if(move.castle)return move.castle==='K'?'O-O':'O-O-O';return symbol+squareName(move.from)+capture+squareName(move.to)+suffix;}
  const pieceValue={p:100,n:320,b:335,r:500,q:900,k:20000};
  function evaluate(position){
    let score=0;
    for(let i=0;i<64;i++){
      const piece=position.board[i];if(!piece)continue;
      const type=piece.toLowerCase(),side=sideOf(piece),row=Math.floor(i/8),col=i%8;
      const advance=side==='w'?6-row:row-1,center=7-(Math.abs(3.5-row)+Math.abs(3.5-col));
      let positional=0;
      if(type==='p')positional=advance*9+center*2;
      else if(type==='n')positional=center*11;
      else if(type==='b')positional=center*5;
      else if(type==='q')positional=center*2;
      else if(type==='k'&&position.fullmove>20)positional=center*4;
      score+=(side==='w'?1:-1)*(pieceValue[type]+positional);
    }
    return position.turn==='w'?score:-score;
  }
  const moveOrder=(position,move)=>{
    const attacker=position.board[move.from]?.toLowerCase(),victim=(move.enPassant?(position.turn==='w'?'p':'P'):position.board[move.to])?.toLowerCase();
    return (move.promotion?pieceValue[move.promotion.toLowerCase()]+800:0)+(victim?pieceValue[victim]*10-pieceValue[attacker]:0)+(move.castle?35:0);
  };
  function findBestMove(position,options={}){
    const deadline=Date.now()+(options.timeMs||3500),maxDepth=options.maxDepth||5,table=new Map();let nodes=0,best=legalMoves(position)[0]||null;
    const timeout={};
    function visit(pos,depth,alpha,beta,ply){
      if((++nodes&1023)===0&&Date.now()>=deadline)throw timeout;
      const key=positionKey(pos)+' '+Math.min(100,pos.halfmove),cached=table.get(key);
      if(cached&&cached.depth>=depth&&ply>0){if(cached.flag==='exact')return cached.score;if(cached.flag==='lower')alpha=Math.max(alpha,cached.score);if(cached.flag==='upper')beta=Math.min(beta,cached.score);if(alpha>=beta)return cached.score;}
      const moves=legalMoves(pos),check=attacked(pos.board,kingIndex(pos.board,pos.turn),pos.turn==='w'?'b':'w');
      if(!moves.length)return check?-100000+ply:0;
      if(pos.halfmove>=100||insufficient(pos))return 0;
      if(depth<=0&&!check)return quiet(pos,alpha,beta,ply);
      const originalAlpha=alpha;
      moves.sort((a,b)=>moveOrder(pos,b)-moveOrder(pos,a));
      let value=-Infinity;
      for(const move of moves){const score=-visit(apply(pos,move),depth-1,-beta,-alpha,ply+1);if(score>value)value=score;if(score>alpha)alpha=score;if(alpha>=beta)break;}
      table.set(key,{depth,score:value,flag:value<=originalAlpha?'upper':value>=beta?'lower':'exact'});
      return value;
    }
    function quiet(pos,alpha,beta,ply){
      if((++nodes&1023)===0&&Date.now()>=deadline)throw timeout;
      if(ply>8)return evaluate(pos);
      const inCheck=attacked(pos.board,kingIndex(pos.board,pos.turn),pos.turn==='w'?'b':'w');
      if(!inCheck){let stand=evaluate(pos);if(stand>=beta)return beta;if(stand>alpha)alpha=stand;}
      const tactical=legalMoves(pos).filter(move=>inCheck||pos.board[move.to]||move.enPassant||move.promotion).sort((a,b)=>moveOrder(pos,b)-moveOrder(pos,a));
      if(inCheck&&!tactical.length)return -100000+ply;
      for(const move of tactical){const score=-quiet(apply(pos,move),-beta,-alpha,ply+1);if(score>=beta)return beta;if(score>alpha)alpha=score;}
      return alpha;
    }
    for(let depth=1;depth<=maxDepth;depth++){
      try{
        let alpha=-Infinity,beta=Infinity,iterationBest=best;
        const moves=legalMoves(position).sort((a,b)=>moveOrder(position,b)-moveOrder(position,a));
        for(const move of moves){const score=-visit(apply(position,move),depth-1,-beta,-alpha,1);if(score>alpha){alpha=score;iterationBest=move;}}
        best=iterationBest;
      }catch(error){if(error!==timeout)throw error;break;}
      if(Date.now()>=deadline)break;
    }
    return {move:best,depth:maxDepth,nodes};
  }
  globalThis.CampusChessEngine={initial,legalMoves,apply,status,positionKey,squareName,notation,findBestMove};
})();
