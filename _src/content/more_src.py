#!/usr/bin/env python3
"""Data for the twenty newer add-ons: the Mate Gallery, Pawn Skeletons, Win-the-Won and Hold-the-Fort positions,
and the Sunday Letter sentence bank. Every position is checked here with python-chess (and Stockfish when present).
Writes content/more.json, which build.py injects as const MORE."""
import json, os, sys, chess, chess.engine
R=os.path.dirname(os.path.abspath(__file__))
L=json.load(open(R+'/../site/data/lessons.json'))
SF='/usr/games/stockfish' if os.path.exists('/usr/games/stockfish') else None

def premate(fen,line):
    b=chess.Board(fen)
    for s in line[:-1]: b.push_san(s)
    return b.fen(), line[-1]

# ---- the Mate Gallery: name, picture, sentence, position (side to move mates in one), the mating move ----
MATES=[]
bad=[]
_b=chess.Board()
for _s in 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7'.split(): _b.push_san(_s)
LEGAL=('legal',"Légal's Mate",'🔨','The queen is left as bait. Black grabs it, and three minor pieces nail the king to e7.',_b.fen(),'Nd5#')
FROM_PLANS={'back-rank':('Back-Rank Mate','🚪','Three loyal pawns lock the king\'s own back door from the inside. The rook walks in and nobody can leave.'),
 'smothered':('Smothered Mate','🛏️','His own men tuck the king into bed so tightly he cannot breathe. The knight says goodnight.'),
 'boden':("Boden's Mate",'✂️','Two bishops close like a pair of scissors across the castled king. Snip.'),
 'epaulette':('Epaulette Mate','🎖️','The king\'s own rooks sit on his shoulders like gold epaulettes. The queen salutes in front of him.'),
 'arabian':('Arabian Mate','🐪','The camel-knight kneels in the corner and guards; the rook strikes along the edge.'),
 'anastasia':("Anastasia's Mate",'👸','A princess hides behind her own pawn. A horse and a rook build the wall around her.'),
 'opera':('Opera Mate','🎭','Morphy at the opera: a bishop holds the stage door while the rook takes the final bow.'),
 'greco':("Greco's Mate",'📜','An old Italian recipe: bishop pins the corner, the queen or rook closes the h-file lid.'),
 'double-bishop':('Two Bishops Mate','🔱','Two bishops lie side by side like the prongs of a fork and pin the king to the edge.'),
 'reti-mate':("Réti's Mate",'🕳️','The king is trapped in his own hole; a bishop drops in from far away.'),
 'lolli':("Lolli's Mate",'🍭','A pawn plants itself on f6 like a lollipop stick, and the queen licks h7.'),
 'blind-swine':('Blind Swine Mate','🐷','Two pigs, two rooks, gorge themselves on the seventh rank, one bite after another.'),
 'morphys-mate':("Morphy's Mate",'🎩','A top hat and a bishop on the long diagonal: the rook gives check and the bishop closes the corner.'),
 'corridor':('Corridor Mate','🏃','The king runs down a long corridor and finds the far door locked.')}
for k,(n,e,l) in FROM_PLANS.items():
    it=L['plans']['items'][k]; b=chess.Board(it['fen']); got=None
    for i,san in enumerate(it['line']):
        mv=b.parse_san(san); t=b.copy(); t.push(mv)
        if t.is_checkmate(): got=(b.fen(),san); break
        b.push(mv)
    if not got:
        for mv in b.legal_moves:
            t=b.copy(); t.push(mv)
            if t.is_checkmate(): got=(b.fen(),b.san(mv)); break
    if not got: bad.append((k,'no mate in line')); continue
    MATES.append({'k':k,'n':n,'e':e,'l':l,'fen':got[0],'m':got[1]})
NEW=[('fools','Fool\'s Mate','🤡','A jester throws open his own front door. The queen walks in on h4.','rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2','Qh4#'),
 ('scholars',"Scholar's Mate",'🎓','The scholar\'s queen and bishop both stare at f7, the square only the king guards.','r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4','Qxf7#'),
 ('damiano',"Damiano's Mate",'🍷','A pawn on g6 holds the wine glass while the queen drinks from h7.','5rk1/5p2/6P1/8/8/8/8/4K2Q w - - 0 1','Qh7#'),
 ('killbox','Kill Box Mate','📦','Queen and rook build a box of three squares around the king and close the lid.','6k1/8/6KQ/8/8/8/8/7R w - - 0 1','Qg7#'),
 ('swallow','Swallow\'s Tail Mate','🐦','The king\'s own rooks spread like a swallow\'s tail; the queen lands right in front of him.','3r1r2/4k3/R7/8/8/7Q/8/7K w - - 0 1','Qe6#'),
 ('hook','Hook Mate','🪝','A pawn holds the knight, the knight holds the rook: a fish-hook, and the rook pulls it tight.','R7/4kp2/5N2/3PP3/8/8/8/6K1 w - - 0 1','Re8#'),
 ('pillsbury',"Pillsbury's Mate",'🎹','A bishop on the long diagonal plays the bass note; the rook slams the g-file key.','5rk1/5p1p/8/8/8/8/1B6/K2R4 w - - 0 1','Rg1#'),
 ('mayet',"Mayet's Mate",'🎯','A bishop from far away holds the rook\'s back as it lands in the corner.','6k1/5p2/8/8/8/8/1B6/K6R w - - 0 1','Rh8#'),
 ('suffocation','Suffocation Mate','😶','A knight checks and a bishop on the long diagonal stops the king breathing on g7.','5rk1/5p1p/8/3N4/8/8/1B6/6K1 w - - 0 1','Ne7#'),
 ('corner','Corner Mate','📐','The king hides in the corner; a knight knocks and a rook guards the only other door.','7k/7p/8/6N1/8/8/8/K5R1 w - - 0 1','Nf7#'),
 ('lawnmower','Lawnmower Mate','🚜','Two rooks mow the board rank by rank until the king is on the edge of the lawn.','k7/6R1/8/8/8/8/8/6KR w - - 0 1','Rh8#'),
 ('david','David and Goliath','🪨','The smallest soldier gives the last check. The giant falls to a pawn.','7k/5P2/6PK/8/8/8/8/8 w - - 0 1','g7#'),
 ('box','Box Mate','🧱','Rook and king build a box on the edge. The rook shuts the last side.','4k3/R7/4K3/8/8/8/8/8 w - - 0 1','Ra8#'),
 ('kiss','Queen\'s Kiss','💋','The queen kisses the king, nose to nose, with her own king standing right behind her.','4k3/8/4K3/8/7Q/8/8/8 w - - 0 1','Qe7#'),
 ('qr','Queen-and-Rook Mate','🏰','The queen bars the side door on c7; the rook walks round to the front and knocks on d8.','1k6/1p6/8/2Q5/8/8/8/K2R4 w - - 0 1','Rd8#'),
 ('anderssen',"Anderssen's Mate",'🧔','A pawn on g7 holds the rook\'s back as it walks onto h8 in the corner.','6k1/6P1/5K2/8/8/8/8/7R w - - 0 1','Rh8#')]
for k,n,e,l,fen,mv in NEW+[LEGAL]:
    b=chess.Board(fen)
    try:
        m=b.parse_san(mv)
    except Exception as ex:
        bad.append((k,'illegal '+mv)); continue
    b.push(m)
    if not b.is_checkmate(): bad.append((k,'not mate')); continue
    MATES.append({'k':k,'n':n,'e':e,'l':l,'fen':fen,'m':mv})
for x in MATES:
    b=chess.Board(x['fen']); b.push_san(x['m']); assert b.is_checkmate(),x['k']

# ---- Pawn Skeletons: pawns (and kings) only ----
SK=[('carlsbad','The Carlsbad','🏔️','4k3/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/4K3 w - - 0 1',
  'White: the minority attack. Push b4 and b5 until c6 cracks.','Black: a knight to e4, then play on the king\'s side.',['qgd-exchange','slav'],['b2','b4','b5','c6']),
 ('isolani','The Isolani','🏝️','4k3/pp3ppp/4p3/8/3P4/8/PP3PPP/4K3 w - - 0 1',
  'With the lonely d-pawn: attack now, use the open lines and the outpost on e5.','Against it: trade pieces, block d5, win the pawn in the ending.',['tarrasch-defence','panov'],['d4','d5']),
 ('hanging','Hanging Pawns','⚖️','4k3/pp3ppp/4p3/8/2PP4/8/P4PPP/4K3 w - - 0 1',
  'With them: keep both side by side and push one at the right moment.','Against them: attack them with pieces so one must step forward.',['qgd-exchange','tarrasch-defence'],['c4','d4']),
 ('maroczy','The Maroczy Bind','🪢','4k3/pp2pp1p/3p2p1/8/2P1P3/8/PP3PPP/4K3 w - - 0 1',
  'White: a vice on d5. Keep b5 and d5 under control and squeeze.','Black: wait, then break with b5 or f5 when it is ready.',['accelerated-dragon','symmetrical-english'],['c4','e4','d5']),
 ('frenchchain','The French Chain','⛓️','4k3/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/4K3 w - - 0 1',
  'White: space on the king\'s side; attack with f4, f5.','Black: hit the base of the chain with c5 and f6.',['french-advance','french'],['d4','e5','c5']),
 ('kidchain','The King\'s Indian Chain','🗡️','4k3/pp3ppp/3p4/2pPp3/2P1P3/8/PP3PPP/4K3 w - - 0 1',
  'White: the queen\'s side, c5 and a breakthrough there.','Black: the king\'s side, f5 and a pawn storm at the king.',['kings-indian'],['d5','e4','e5']),
 ('stonewall','The Stonewall','🧱','4k3/pp3ppp/4p3/3p4/3P1P2/4P3/PP4PP/4K3 w - - 0 1',
  'With it: a knight on e5 and an attack on the king.','Against it: the e5 square is the hole; trade the dark-squared bishops.',['dutch-stonewall','london'],['d4','e3','f4','e5']),
 ('hedgehog','The Hedgehog','🦔','4k3/5ppp/pp1pp3/8/2P1P3/8/PP3PPP/4K3 w - - 0 1',
  'White: space; stop b5 and d5 and do not over-reach.','Black: sit still, then spring out with b5 or d5.',['symmetrical-english','english'],['b6','d6','e6']),
 ('scheveningen','The Small Centre','🏠','4k3/pp3ppp/3pp3/8/4P3/8/PPP2PPP/4K3 w - - 0 1',
  'White: attack on the king\'s side with f4, g4, g5.','Black: d5 or a queen\'s-side counter-attack down the c-file.',['scheveningen','najdorf'],['d6','e6']),
 ('benoni','The Benoni','🌀','4k3/pp3ppp/3p4/2pP4/4P3/8/PP3PPP/4K3 w - - 0 1',
  'White: the e5 break and the centre.','Black: the queen\'s-side majority, b5 and a long bishop.',['benoni'],['c5','d5','d6']),
 ('openfile','The Open File','🛣️','4k3/pp3ppp/4p3/8/8/4P3/PP3PPP/4K3 w - - 0 1',
  'Both: put a rook on the d-file first and invade on the seventh.','Whoever owns the file owns the middle of the board.',['qgd-exchange','french-exchange'],['d1','d8']),
 ('caro','The Caro-Kann Slab','🪨','4k3/pp3ppp/2p1p3/8/3P4/8/PPP2PPP/4K3 w - - 0 1',
  'White: space and the e5 square.','Black: a solid wall; c5 at the right time.',['caro-classical','caro-advance'],['c6','e6'])]
SKS=[]
for k,n,e,fen,w,bl,ops,mk in SK:
    b=chess.Board(fen); assert b.is_valid(),k
    ops=[o for o in ops if o in L['openings']['items']]
    SKS.append({'k':k,'n':n,'e':e,'fen':fen,'w':w,'b':bl,'ops':ops,'mk':mk})

# ---- Win the Won Game, Hold the Fort ----
WON=[('pieceup','An extra knight','6k1/5ppp/8/8/8/5N2/5PPP/6K1 w - - 0 1','Trade pieces, not pawns. Bring the king up before anything clever.'),
 ('pawnup','A pawn up, rooks on','6k1/5ppp/8/8/8/8/P4PPP/R5K1 w - - 0 1','Rook behind the passed pawn. King to the queen\'s side.'),
 ('exchange','The exchange up','6k1/5pp1/4b2p/8/8/8/5PPP/3R2K1 w - - 0 1','A rook beats a bishop: find an open file, reach the seventh rank.'),
 ('outside','An outside passer','8/5ppp/4k3/8/8/4K3/P4PPP/8 w - - 0 1','Push the a-pawn to pull the king away, then eat the other side.'),
 ('queenup','A queen against a rook','8/1r6/8/4k3/8/8/8/3QK3 w - - 0 1','Checks to push the king to the edge, then a fork of king and rook.'),
 ('bishopup','A bishop up','6k1/5ppp/8/8/8/3B4/5PPP/6K1 w - - 0 1','Make a passed pawn on the king\'s side and walk it home.')]
HOLD=[('philidor','A pawn down: Philidor','4k3/8/r7/4PK2/8/8/8/7R b - - 0 1','Rook on your third rank. When the pawn steps onto it, run to the back and check from behind.'),
 ('kingfront','King in front of the pawn','8/8/8/4k3/8/4PK2/8/8 b - - 0 1','Stand in front of the pawn and keep the opposition.'),
 ('oppbishops','Opposite bishops, two down','8/5k2/3b4/5P2/4P3/3B4/5K2/8 b - - 0 1','Park your king in front of the pawns on a square your bishop guards. Two pawns up and still a draw.'),
 ('wrongbishop','The wrong bishop','7k/8/6KP/8/8/8/8/5B2 b - - 0 1','Stay in the corner. The bishop can never cover h8.'),
 ('rookpawn','Rook pawn: the corner','8/8/8/8/8/k7/p7/K7 w - - 0 1','Shuffle in the corner; stalemate is your friend.'),
 ('vancura','Vancura defence','8/8/r5k1/8/P7/8/8/R5K1 b - - 0 1','Rook to the side, attacking the pawn from the side, and stay there.')]
def chk(lst,tag):
    out=[]
    for k,n,fen,tip in lst:
        b=chess.Board(fen); assert b.is_valid(),(tag,k,b.status())
        ev=None
        if SF:
            with chess.engine.SimpleEngine.popen_uci(SF) as en:
                s=en.analyse(b,chess.engine.Limit(time=.6))['score'].white()
                ev=s.score(mate_score=10000)
        out.append({'k':k,'n':n,'fen':fen,'tip':tip,'ev':ev})
    return out
WONS=chk(WON,'won'); HOLDS=chk(HOLD,'hold')

# ---- the Sunday Letter: fixed sentences, recorded in each master's voice ----
LET={'hi':'Dear friend.',
 'd0':'You did not sit at the board this week. Ten minutes tomorrow is enough to start again.',
 'd1':'You came to the board once or twice this week. A little every day beats a lot on Sunday.',
 'd3':'You came to the board on most days this week. That is how players grow.',
 'd7':'You came to the board every day this week. I could not have done better myself.',
 'l0':'You learned no new lines this week, so this week, learn one.',
 'l1':'You learned some new lines this week.',
 'l5':'You learned many new lines this week. Now make sure they stay learned.',
 'due':'Some old lines are waiting for review. Do those first, before anything new.',
 'nodue':'Your old lines are all up to date.',
 'acc_up':'Your best moves are rising. Keep doing what you are doing.',
 'acc_dn':'Your best moves slipped a little. Slow down and look three times before each move.',
 'puz':'Your own mistakes are waiting as puzzles. Solve them; they are the most useful puzzles you will ever see.',
 'games0':'You played no games this week. Lessons teach, but games test. Play one.',
 'games':'You played games this week. Review each one, and ask the three questions.',
 'leak':'Your leak is still there. Drill it twice this week.',
 'aims':'Three aims for the week.',
 'a_review':'Review your due lines.',
 'a_new':'Learn one new opening, with its picture.',
 'a_end':'Win one ending against the engine.',
 'a_game':'Play two slow games and review both.',
 'a_puz':'Solve your saved puzzles.',
 'a_mate':'Learn three mates from the gallery.',
 'a_leak':'Drill your worst leak.',
 'bye':'Until next Sunday, at the Divan.'}
json.dump({'mates':MATES,'skel':SKS,'won':WONS,'hold':HOLDS,'letter':LET},open(R+'/more.json','w'),ensure_ascii=False)
print('mates',len(MATES),'bad',bad,'| skeletons',len(SKS),'| won',[(x['k'],x['ev']) for x in WONS],'| hold',[(x['k'],x['ev']) for x in HOLDS])
