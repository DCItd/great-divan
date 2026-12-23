(function(){'use strict';
const TXT={"ui-hero": "London, 1843. The Grand Cigar Divan, on the Strand. One player, both colours, and a table that has been waiting for you.", "ui-book-o": "Book one. Cannon Fever. One hundred and one openings in eleven chapters, from the four-move checkmates to the great defences. Each line is a short story. Watch it, then play it from memory.", "ui-book-m": "Book two. The Forge. Fifty middlegame plans and knock-out patterns. Learn the shape of the pawns, and the plan comes with it. This is where good endings are made.", "ui-book-e": "Book three. The King's Walk. Forty-seven endgames that you play out against the engine, from the basic checkmates to Lucena and Philidor.", "ui-cast": "When a lesson begins the table rumbles, the board turns, and the pieces wake up. Each one tells you why it moves.", "ui-c-p": "The Foot Soldier. One step at a time. Reach the far side and he becomes anything he likes.", "ui-c-n": "The Cavalier. He jumps in an L, and he is the only one who leaps over the others.", "ui-c-b": "The Gunner. He fires along the diagonals and never leaves his colour.", "ui-c-r": "The Tower. Straight lines only. He loves an open file and the seventh rank.", "ui-c-q": "The Queen. Every direction, any distance. Bring her out late.", "ui-c-k": "The King. One square at a time. Hide him early, then march him out in the ending.", "ui-sec-open": "Cannon Fever. The table is set. Pick up where the story left off, open the library, or roam the opening map.", "ui-sec-mid": "The Forge. Here the pawns set the plan. Watch each plan appear on the board, then play its first move.", "ui-sec-end": "The King's Walk. Few pieces, exact moves. You play, the engine defends, and the king finally walks.", "ui-sec-play": "The Table. Play the computer at eight levels, or a friend on this screen.", "ui-map": "The opening map. Move either side. Tap a piece to see every move it has, and the chance of winning with each one. Green is best, yellow is playable, red loses ground.", "ui-help": "How it works. Tap a piece, then tap where it goes, or drag it there. Green arrows are the best moves, yellow are playable, and red lose ground. The number on each arrow is the chance of winning. Swipe a drawer down to hide it. Double tap any text to hear it read aloud.", "ui-sign": "Simpson's Divan Tavern, on the Strand in London. This is the real Divan, where the great players met. The brass sign is still on the wall.", "ui-plaque": "The board in this app is drawn from the original one, in use at Simpson's in the Strand since 1826. Staunton, Morphy, Steinitz, Zukertort, Blackburne, Tarrasch, Chigorin and Doctor Lasker all played on it.", "ui-web": "My web. Your own lines, kept on this device. Save the moves on the board, come back to them, change them, share them or delete them."};
const SIL='data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
const VH={"emma": "38bef5bf", "george": "b469254b", "heart": "a6b25ecd", "michael": "a5aa6e0d"};
const TOUR=[{"k": "t1", "w": "staunton", "h": "Welcome", "x": "Welcome to the Divan. Five rooms sit along the bottom of the screen: Story, Openings, Middle, Endgame and Play. Tap a room, then follow the brass button. Tap any words twice to hear them read."}, {"k": "t2", "w": "morphy", "h": "Openings", "x": "Every opening begins with a picture. Say the sentence out loud, watch the pieces show the line, then play it from memory. Bring out every piece before you attack. That is how I won."}, {"k": "t3", "w": "anderssen", "h": "The map and My web", "x": "On the Free Map you may move both sides, and every move wears a number. Green is strong, yellow is playable, red dashes are a slip. Save your own lines in My web and practise them like lessons."}, {"k": "t4", "w": "steinitz", "h": "The middlegame", "x": "In the Forge you learn plans, not single moves. Small advantages add up: a better pawn, a stronger square, an open file. Watch the plan, then make its first move."}, {"k": "t5", "w": "lasker", "h": "Endgames and play", "x": "In the King's Walk you must win a won ending against the engine, or hold a drawn one. Then play a real game, tap Review, and your mistakes come back as puzzles."}, {"k": "t6", "w": "staunton", "h": "The new rooms", "x": "Ten new rooms have opened. Guess the masters' moves at the Champions' Table. Find your leaks. Meet the Regulars. Use Table Mode beside a real board, walk the Memory Palace, and climb the Blindfold Ladder. They are all on the Story page."}, {"k": "t7", "w": "lasker", "h": "The winning week", "x": "Here is how to win more games. Ten minutes a day beats an hour on Sunday. One new story. Then whatever is due for review. One game, and review it. Fix one leak. And when you slip twice, breathe, then play on."}, {"k": "s1", "w": "morphy", "h": "The Divan song", "x": "See the picture, say the line,"}, {"k": "s2", "w": "anderssen", "h": "The Divan song", "x": "play it till the moves are mine."}, {"k": "s3", "w": "steinitz", "h": "The Divan song", "x": "Plan the middle, king goes in,"}, {"k": "s4", "w": "lasker", "h": "The Divan song", "x": "review each game, and then you win!"}];
const MORE={"mates": [{"k": "back-rank", "n": "Back-Rank Mate", "e": "🚪", "l": "Three loyal pawns lock the king's own back door from the inside. The rook walks in and nobody can leave.", "fen": "5k2/5ppp/5P2/8/8/8/1q3PPP/3R2K1 w - - 0 2", "m": "Rd8#"}, {"k": "smothered", "n": "Smothered Mate", "e": "🛏️", "l": "His own men tuck the king into bed so tightly he cannot breathe. The knight says goodnight.", "fen": "6rk/6pp/7N/8/8/8/8/6K1 w - - 0 5", "m": "Nf7#"}, {"k": "boden", "n": "Boden's Mate", "e": "✂️", "l": "Two bishops close like a pair of scissors across the castled king. Snip.", "fen": "2kr4/p2n4/2p5/8/5B2/8/8/2K2B2 w - - 0 2", "m": "Ba6#"}, {"k": "epaulette", "n": "Epaulette Mate", "e": "🎖️", "l": "The king's own rooks sit on his shoulders like gold epaulettes. The queen salutes in front of him.", "fen": "3rkr2/8/8/8/6Q1/8/8/6K1 w - - 0 1", "m": "Qe6#"}, {"k": "arabian", "n": "Arabian Mate", "e": "🐪", "l": "The camel-knight kneels in the corner and guards; the rook strikes along the edge.", "fen": "R5rk/8/1p3N2/8/8/8/8/7K w - - 4 3", "m": "Rxg8#"}, {"k": "anastasia", "n": "Anastasia's Mate", "e": "👸", "l": "A princess hides behind her own pawn. A horse and a rook build the wall around her.", "fen": "5r2/4Nppk/8/8/8/8/8/K2R4 w - - 0 3", "m": "Rh1#"}, {"k": "opera", "n": "Opera Mate", "e": "🎭", "l": "Morphy at the opera: a bishop holds the stage door while the rook takes the final bow.", "fen": "1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w k - 0 17", "m": "Rd8#"}, {"k": "greco", "n": "Greco's Mate", "e": "📜", "l": "An old Italian recipe: bishop pins the corner, the queen or rook closes the h-file lid.", "fen": "7k/6p1/8/8/2B5/8/8/3Q2K1 w - - 2 2", "m": "Qh5#"}, {"k": "reti-mate", "n": "Réti's Mate", "e": "🕳️", "l": "The king is trapped in his own hole; a bishop drops in from far away.", "fen": "rnb2b1r/ppk2ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR w - - 2 11", "m": "Bd8#"}, {"k": "lolli", "n": "Lolli's Mate", "e": "🍭", "l": "A pawn plants itself on f6 like a lollipop stick, and the queen licks h7.", "fen": "5r1k/5p1p/5PpQ/8/8/8/8/6K1 w - - 2 2", "m": "Qg7#"}, {"k": "blind-swine", "n": "Blind Swine Mate", "e": "🐷", "l": "Two pigs, two rooks, gorge themselves on the seventh rank, one bite after another.", "fen": "5rk1/1R5R/8/8/8/8/8/6K1 w - - 1 3", "m": "Rbg7#"}, {"k": "morphys-mate", "n": "Morphy's Mate", "e": "🎩", "l": "A top hat and a bishop on the long diagonal: the rook gives check and the bishop closes the corner.", "fen": "5r1k/5p1p/5n2/8/8/8/1B6/6RK w - - 0 1", "m": "Bxf6#"}, {"k": "corridor", "n": "Corridor Mate", "e": "🏃", "l": "The king runs down a long corridor and finds the far door locked.", "fen": "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1", "m": "Rd8#"}, {"k": "fools", "n": "Fool's Mate", "e": "🤡", "l": "A jester throws open his own front door. The queen walks in on h4.", "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2", "m": "Qh4#"}, {"k": "scholars", "n": "Scholar's Mate", "e": "🎓", "l": "The scholar's queen and bishop both stare at f7, the square only the king guards.", "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", "m": "Qxf7#"}, {"k": "damiano", "n": "Damiano's Mate", "e": "🍷", "l": "A pawn on g6 holds the wine glass while the queen drinks from h7.", "fen": "5rk1/5p2/6P1/8/8/8/8/4K2Q w - - 0 1", "m": "Qh7#"}, {"k": "killbox", "n": "Kill Box Mate", "e": "📦", "l": "Queen and rook build a box of three squares around the king and close the lid.", "fen": "6k1/8/6KQ/8/8/8/8/7R w - - 0 1", "m": "Qg7#"}, {"k": "swallow", "n": "Swallow's Tail Mate", "e": "🐦", "l": "The king's own rooks spread like a swallow's tail; the queen lands right in front of him.", "fen": "3r1r2/4k3/R7/8/8/7Q/8/7K w - - 0 1", "m": "Qe6#"}, {"k": "hook", "n": "Hook Mate", "e": "🪝", "l": "A pawn holds the knight, the knight holds the rook: a fish-hook, and the rook pulls it tight.", "fen": "R7/4kp2/5N2/3PP3/8/8/8/6K1 w - - 0 1", "m": "Re8#"}, {"k": "pillsbury", "n": "Pillsbury's Mate", "e": "🎹", "l": "A bishop on the long diagonal plays the bass note; the rook slams the g-file key.", "fen": "5rk1/5p1p/8/8/8/8/1B6/K2R4 w - - 0 1", "m": "Rg1#"}, {"k": "mayet", "n": "Mayet's Mate", "e": "🎯", "l": "A bishop from far away holds the rook's back as it lands in the corner.", "fen": "6k1/5p2/8/8/8/8/1B6/K6R w - - 0 1", "m": "Rh8#"}, {"k": "suffocation", "n": "Suffocation Mate", "e": "😶", "l": "A knight checks and a bishop on the long diagonal stops the king breathing on g7.", "fen": "5rk1/5p1p/8/3N4/8/8/1B6/6K1 w - - 0 1", "m": "Ne7#"}, {"k": "corner", "n": "Corner Mate", "e": "📐", "l": "The king hides in the corner; a knight knocks and a rook guards the only other door.", "fen": "7k/7p/8/6N1/8/8/8/K5R1 w - - 0 1", "m": "Nf7#"}, {"k": "lawnmower", "n": "Lawnmower Mate", "e": "🚜", "l": "Two rooks mow the board rank by rank until the king is on the edge of the lawn.", "fen": "k7/6R1/8/8/8/8/8/6KR w - - 0 1", "m": "Rh8#"}, {"k": "david", "n": "David and Goliath", "e": "🪨", "l": "The smallest soldier gives the last check. The giant falls to a pawn.", "fen": "7k/5P2/6PK/8/8/8/8/8 w - - 0 1", "m": "g7#"}, {"k": "box", "n": "Box Mate", "e": "🧱", "l": "Rook and king build a box on the edge. The rook shuts the last side.", "fen": "4k3/R7/4K3/8/8/8/8/8 w - - 0 1", "m": "Ra8#"}, {"k": "kiss", "n": "Queen's Kiss", "e": "💋", "l": "The queen kisses the king, nose to nose, with her own king standing right behind her.", "fen": "4k3/8/4K3/8/7Q/8/8/8 w - - 0 1", "m": "Qe7#"}, {"k": "qr", "n": "Queen-and-Rook Mate", "e": "🏰", "l": "The queen bars the side door on c7; the rook walks round to the front and knocks on d8.", "fen": "1k6/1p6/8/2Q5/8/8/8/K2R4 w - - 0 1", "m": "Rd8#"}, {"k": "anderssen", "n": "Anderssen's Mate", "e": "🧔", "l": "A pawn on g7 holds the rook's back as it walks onto h8 in the corner.", "fen": "6k1/6P1/5K2/8/8/8/8/7R w - - 0 1", "m": "Rh8#"}, {"k": "legal", "n": "Légal's Mate", "e": "🔨", "l": "The queen is left as bait. Black grabs it, and three minor pieces nail the king to e7.", "fen": "rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 1 7", "m": "Nd5#"}], "skel": [{"k": "carlsbad", "n": "The Carlsbad", "e": "🏔️", "fen": "4k3/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/4K3 w - - 0 1", "w": "White: the minority attack. Push b4 and b5 until c6 cracks.", "b": "Black: a knight to e4, then play on the king's side.", "ops": ["qgd-exchange", "slav"], "mk": ["b2", "b4", "b5", "c6"]}, {"k": "isolani", "n": "The Isolani", "e": "🏝️", "fen": "4k3/pp3ppp/4p3/8/3P4/8/PP3PPP/4K3 w - - 0 1", "w": "With the lonely d-pawn: attack now, use the open lines and the outpost on e5.", "b": "Against it: trade pieces, block d5, win the pawn in the ending.", "ops": ["tarrasch-defence", "panov"], "mk": ["d4", "d5"]}, {"k": "hanging", "n": "Hanging Pawns", "e": "⚖️", "fen": "4k3/pp3ppp/4p3/8/2PP4/8/P4PPP/4K3 w - - 0 1", "w": "With them: keep both side by side and push one at the right moment.", "b": "Against them: attack them with pieces so one must step forward.", "ops": ["qgd-exchange", "tarrasch-defence"], "mk": ["c4", "d4"]}, {"k": "maroczy", "n": "The Maroczy Bind", "e": "🪢", "fen": "4k3/pp2pp1p/3p2p1/8/2P1P3/8/PP3PPP/4K3 w - - 0 1", "w": "White: a vice on d5. Keep b5 and d5 under control and squeeze.", "b": "Black: wait, then break with b5 or f5 when it is ready.", "ops": ["accelerated-dragon", "symmetrical-english"], "mk": ["c4", "e4", "d5"]}, {"k": "frenchchain", "n": "The French Chain", "e": "⛓️", "fen": "4k3/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/4K3 w - - 0 1", "w": "White: space on the king's side; attack with f4, f5.", "b": "Black: hit the base of the chain with c5 and f6.", "ops": ["french-advance", "french"], "mk": ["d4", "e5", "c5"]}, {"k": "kidchain", "n": "The King's Indian Chain", "e": "🗡️", "fen": "4k3/pp3ppp/3p4/2pPp3/2P1P3/8/PP3PPP/4K3 w - - 0 1", "w": "White: the queen's side, c5 and a breakthrough there.", "b": "Black: the king's side, f5 and a pawn storm at the king.", "ops": ["kings-indian"], "mk": ["d5", "e4", "e5"]}, {"k": "stonewall", "n": "The Stonewall", "e": "🧱", "fen": "4k3/pp3ppp/4p3/3p4/3P1P2/4P3/PP4PP/4K3 w - - 0 1", "w": "With it: a knight on e5 and an attack on the king.", "b": "Against it: the e5 square is the hole; trade the dark-squared bishops.", "ops": ["dutch-stonewall", "london"], "mk": ["d4", "e3", "f4", "e5"]}, {"k": "hedgehog", "n": "The Hedgehog", "e": "🦔", "fen": "4k3/5ppp/pp1pp3/8/2P1P3/8/PP3PPP/4K3 w - - 0 1", "w": "White: space; stop b5 and d5 and do not over-reach.", "b": "Black: sit still, then spring out with b5 or d5.", "ops": ["symmetrical-english", "english"], "mk": ["b6", "d6", "e6"]}, {"k": "scheveningen", "n": "The Small Centre", "e": "🏠", "fen": "4k3/pp3ppp/3pp3/8/4P3/8/PPP2PPP/4K3 w - - 0 1", "w": "White: attack on the king's side with f4, g4, g5.", "b": "Black: d5 or a queen's-side counter-attack down the c-file.", "ops": ["scheveningen", "najdorf"], "mk": ["d6", "e6"]}, {"k": "benoni", "n": "The Benoni", "e": "🌀", "fen": "4k3/pp3ppp/3p4/2pP4/4P3/8/PP3PPP/4K3 w - - 0 1", "w": "White: the e5 break and the centre.", "b": "Black: the queen's-side majority, b5 and a long bishop.", "ops": ["benoni"], "mk": ["c5", "d5", "d6"]}, {"k": "openfile", "n": "The Open File", "e": "🛣️", "fen": "4k3/pp3ppp/4p3/8/8/4P3/PP3PPP/4K3 w - - 0 1", "w": "Both: put a rook on the d-file first and invade on the seventh.", "b": "Whoever owns the file owns the middle of the board.", "ops": ["qgd-exchange", "french-exchange"], "mk": ["d1", "d8"]}, {"k": "caro", "n": "The Caro-Kann Slab", "e": "🪨", "fen": "4k3/pp3ppp/2p1p3/8/3P4/8/PPP2PPP/4K3 w - - 0 1", "w": "White: space and the e5 square.", "b": "Black: a solid wall; c5 at the right time.", "ops": ["caro-classical", "caro-advance"], "mk": ["c6", "e6"]}], "won": [{"k": "pieceup", "n": "An extra knight", "fen": "6k1/5ppp/8/8/8/5N2/5PPP/6K1 w - - 0 1", "tip": "Trade pieces, not pawns. Bring the king up before anything clever.", "ev": 484}, {"k": "pawnup", "n": "A pawn up, rooks on", "fen": "6k1/5ppp/8/8/8/8/P4PPP/R5K1 w - - 0 1", "tip": "Rook behind the passed pawn. King to the queen's side.", "ev": 657}, {"k": "exchange", "n": "The exchange up", "fen": "6k1/5pp1/4b2p/8/8/8/5PPP/3R2K1 w - - 0 1", "tip": "A rook beats a bishop: find an open file, reach the seventh rank.", "ev": 268}, {"k": "outside", "n": "An outside passer", "fen": "8/5ppp/4k3/8/8/4K3/P4PPP/8 w - - 0 1", "tip": "Push the a-pawn to pull the king away, then eat the other side.", "ev": 489}, {"k": "queenup", "n": "A queen against a rook", "fen": "8/1r6/8/4k3/8/8/8/3QK3 w - - 0 1", "tip": "Checks to push the king to the edge, then a fork of king and rook.", "ev": 293}, {"k": "bishopup", "n": "A bishop up", "fen": "6k1/5ppp/8/8/8/3B4/5PPP/6K1 w - - 0 1", "tip": "Make a passed pawn on the king's side and walk it home.", "ev": 451}], "hold": [{"k": "philidor", "n": "A pawn down: Philidor", "fen": "4k3/8/r7/4PK2/8/8/8/7R b - - 0 1", "tip": "Rook on your third rank. When the pawn steps onto it, run to the back and check from behind.", "ev": 0}, {"k": "kingfront", "n": "King in front of the pawn", "fen": "8/8/8/4k3/8/4PK2/8/8 b - - 0 1", "tip": "Stand in front of the pawn and keep the opposition.", "ev": 0}, {"k": "oppbishops", "n": "Opposite bishops, two down", "fen": "8/5k2/3b4/5P2/4P3/3B4/5K2/8 b - - 0 1", "tip": "Park your king in front of the pawns on a square your bishop guards. Two pawns up and still a draw.", "ev": 0}, {"k": "wrongbishop", "n": "The wrong bishop", "fen": "7k/8/6KP/8/8/8/8/5B2 b - - 0 1", "tip": "Stay in the corner. The bishop can never cover h8.", "ev": 0}, {"k": "rookpawn", "n": "Rook pawn: the corner", "fen": "8/8/8/8/8/k7/p7/K7 w - - 0 1", "tip": "Shuffle in the corner; stalemate is your friend.", "ev": 0}, {"k": "vancura", "n": "Vancura defence", "fen": "8/8/r5k1/8/P7/8/8/R5K1 b - - 0 1", "tip": "Rook to the side, attacking the pawn from the side, and stay there.", "ev": 0}], "letter": {"hi": "Dear friend.", "d0": "You did not sit at the board this week. Ten minutes tomorrow is enough to start again.", "d1": "You came to the board once or twice this week. A little every day beats a lot on Sunday.", "d3": "You came to the board on most days this week. That is how players grow.", "d7": "You came to the board every day this week. I could not have done better myself.", "l0": "You learned no new lines this week, so this week, learn one.", "l1": "You learned some new lines this week.", "l5": "You learned many new lines this week. Now make sure they stay learned.", "due": "Some old lines are waiting for review. Do those first, before anything new.", "nodue": "Your old lines are all up to date.", "acc_up": "Your best moves are rising. Keep doing what you are doing.", "acc_dn": "Your best moves slipped a little. Slow down and look three times before each move.", "puz": "Your own mistakes are waiting as puzzles. Solve them; they are the most useful puzzles you will ever see.", "games0": "You played no games this week. Lessons teach, but games test. Play one.", "games": "You played games this week. Review each one, and ask the three questions.", "leak": "Your leak is still there. Drill it twice this week.", "aims": "Three aims for the week.", "a_review": "Review your due lines.", "a_new": "Learn one new opening, with its picture.", "a_end": "Win one ending against the engine.", "a_game": "Play two slow games and review both.", "a_puz": "Solve your saved puzzles.", "a_mate": "Learn three mates from the gallery.", "a_leak": "Drill your worst leak.", "bye": "Until next Sunday, at the Divan."}};
const TOURH={"s1": "9b122ebb", "s2": "d9ff9b79", "s3": "ebecaaa6", "s4": "513d7040", "t1": "ead55361", "t2": "ca289981", "t3": "a9d6b734", "t4": "e175d9ea", "t5": "d27a60b4", "t6": "1f710f97", "t7": "57838b9d"};
// ===== core: helpers, settings, sound, voice, reader, engine =====
const BUILD='20261223-134116';
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
let SPD=1;
const sleep=ms=>new Promise(r=>setTimeout(r,ms/SPD)), later=(f,ms)=>setTimeout(f,ms/SPD);
const LS={get(k,d){try{const v=localStorage.getItem('gd-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('gd-'+k,JSON.stringify(v))}catch(e){}}};
const pad2=n=>String(n).padStart(2,'0');
const dstr=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const today=()=>dstr(new Date());
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return dstr(d)};
const FILES='abcdefgh', NAME={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};
const calm=()=>document.body.classList.contains('calm')||matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- settings and progress (kept on this device only)
const S=Object.assign({sound:true,speak:true,haptic:true,voice:0,easy:false,big:false,profile:'',level:1,hlvl:'club',story:true,ltok:null},LS.get('set',null)||{easy:LS.get('easy',0)==1,big:LS.get('big',0)==1,voice:+LS.get('voice',0)||0,profile:LS.get('profile','')||'',hlvl:LS.get('hlvl','club'),ltok:LS.get('ltok',null)});
const saveS=()=>LS.set('set',S);
let ST=Object.assign({days:{},deck:{},puzzles:[]},LS.get('stats2',{}));
ST.done=Object.assign({o:{},p:{},e:{}},ST.done||{});
const saveST=()=>{LS.set('stats2',ST);if(typeof UI!=='undefined'&&UI.report)UI.report()};
const day=()=>ST.days[today()]||(ST.days[today()]={moves:0,good:0,reviews:0});
const announce=t=>{const e=$('#sr');e.textContent='';setTimeout(()=>{e.textContent=t},40)};
let toastT=0;
const toast=(m,ms)=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms||2800)};

// ---- sound effects (made on the spot, no files)
let AC=null,NB=null;
function ac(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!AC){try{AC=new C();if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){return null}}if(AC.state!=='running')AC.resume().catch(()=>{});return AC}
function tone(f,d,type,v,delay){if(!S.sound)return;const a=ac();if(!a)return;try{const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v||.18,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function noise(d,v,freq,q,delay,type){if(!S.sound)return;const a=ac();if(!a)return;try{if(!NB){NB=a.createBuffer(1,a.sampleRate,a.sampleRate);const ch=NB.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1}
  const t=a.currentTime+(delay||0),s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=NB;s.loop=true;f.type=type||'lowpass';f.frequency.value=freq||400;f.Q.value=q||.7;g.gain.setValueAtTime(v||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);s.stop(t+d+.05)}catch(e){}}
const SFX={
 move(){noise(.07,.5,1700,1.2,0,'bandpass');tone(150,.09,'sine',.3)},
 capture(){noise(.1,.7,1200,1,0,'bandpass');tone(110,.14,'square',.16);tone(70,.2,'sine',.3)},
 check(){tone(880,.12,'triangle',.14);tone(1175,.2,'triangle',.12,.1)},
 good(){tone(784,.14,'sine',.14);tone(1047,.25,'sine',.12,.12)},
 bad(){tone(196,.2,'sawtooth',.08);tone(147,.28,'sawtooth',.08,.14)},
 win(){[523,659,784,1047].forEach((f,i)=>tone(f,.28,'sine',.15,i*.11))},
 rumble(){noise(.7,.9,90,.8);tone(48,.7,'sine',.5);tone(61,.6,'triangle',.22,.05)},
 whoosh(){noise(.45,.3,900,.6,0,'bandpass')},
 thud(){noise(.25,.9,160,.7);tone(58,.3,'sine',.6)},
 tick(){noise(.04,.3,2600,2,0,'bandpass')},
 pop(){tone(520,.08,'sine',.13);tone(780,.1,'sine',.1,.06)}
};
// ---- touch feedback: Android vibrates; recent iPhones tick through a hidden switch
function hapTick(){try{const l=document.createElement('label');l.setAttribute('aria-hidden','true');l.style.display='none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');l.appendChild(i);document.head.appendChild(l);l.click();document.head.removeChild(l)}catch(e){}}
function hap(p){if(!S.haptic)return;try{if(navigator.vibrate){navigator.vibrate(p);return}const n=Array.isArray(p)?Math.ceil(p.length/2):1;for(let i=0;i<Math.min(n,3);i++)setTimeout(hapTick,i*120)}catch(e){}}

// ---- recorded voice: short words and phrases cut from one sound file per voice
// a download that gives up after a while, then falls back to any older copy the phone already holds
function getT(url,kind,ms){const c=window.AbortController?new AbortController():null;let tm;const net=fetch(url,c?{signal:c.signal}:{}).then(r=>{if(!r.ok)throw new Error('http');return r[kind]()});
 const lim=new Promise((_,rej)=>{tm=setTimeout(()=>{if(c)c.abort();rej(new Error('slow'))},ms||9000)});
 return Promise.race([net,lim]).then(v=>{clearTimeout(tm);return v},e=>{clearTimeout(tm);if(!window.caches)throw e;return caches.match(url.split('?')[0],{ignoreSearch:true}).then(r=>{if(!r)throw e;return r[kind]()})})}
const VOX=[['heart','Heart'],['michael','Michael'],['emma','Emma'],['george','George']];
const Voice={meta:{},bufs:{},pend:{},srcs:[],tEnd:0,
 async init(){try{this.meta=await getT('audio/vocab.json?v='+BUILD,'json',8000)}catch(e){this.meta={}}},
 name(){const v=VOX[S.voice][0];return this.meta[v]?v:(this.meta.heart?'heart':null)},
 load(v){if(this.bufs[v])return Promise.resolve(this.bufs[v]);if(this.pend[v])return this.pend[v];const a=ac();if(!a)return Promise.resolve(null);
  return this.pend[v]=getT(`audio/${v}/vocab.mp3?h=${VH[v]||BUILD}`,'arrayBuffer',30000).then(b=>new Promise((res,rej)=>{const tm=setTimeout(()=>rej(new Error('decode')),15000);a.decodeAudioData(b,x=>{clearTimeout(tm);res(x)},e=>{clearTimeout(tm);rej(e)})})).then(buf=>(this.bufs[v]=buf)).catch(()=>{delete this.pend[v];return null})},
 est(keys,v){const m=this.meta[v]||{};let t=0;for(const k of keys){if(k==='_')t+=.2;else if(m[k])t+=m[k][1]+.04}return t},
 warm(){const v=this.name();if(v&&S.sound&&S.speak)this.load(v)},
 stop(){this.srcs.forEach(s=>{try{s.stop()}catch(e){}});this.srcs=[];this.tEnd=0},
 async say(keys,queue){if(!S.sound||!S.speak||!keys||!keys.length)return 0;const v=this.name();if(!v)return 0;
  // never hold a lesson up for the recording: if it is not in memory within a moment, this line stays silent and keeps its timing
  let buf=this.bufs[v];if(!buf){buf=await Promise.race([this.load(v),new Promise(r=>setTimeout(()=>r(null),600))]);if(!buf)return this.est(keys,v)}const a=ac();if(!a)return 0;
  if(!queue)this.stop();else if(this.tEnd-a.currentTime>2.6)return 0;let t=Math.max(a.currentTime+.03,queue?this.tEnd:0),total=0;const m=this.meta[v];
  for(const k of keys){if(k==='_'){t+=.2;total+=.2;continue}const o=m[k];if(!o)continue;const s=a.createBufferSource();s.buffer=buf;s.connect(a.destination);s.start(t,Math.max(0,o[0]-.012),o[1]+.035);this.srcs.push(s);t+=o[1]+.04;total+=o[1]+.04}
  this.tEnd=t;return total}
};
function moveKeys(m){if(m.flags.includes('k'))return ['castle-k'];if(m.flags.includes('q'))return ['castle-q'];const k=[];const cap=m.flags.includes('c')||m.flags.includes('e');
 if(m.piece==='p'){if(cap)k.push('f-'+m.from[0],'takes')}else k.push('pc-'+m.piece.toUpperCase(),cap?'takes':'to');
 k.push('sq-'+m.to);if(m.promotion)k.push('becomes','pc-'+m.promotion.toUpperCase());if(m.san.includes('#'))k.push('mate');else if(m.san.includes('+'))k.push('check');return k}
function moveWords(m){if(m.flags.includes('k'))return 'Castles kingside';if(m.flags.includes('q'))return 'Castles queenside';const cap=m.flags.includes('c')||m.flags.includes('e');
 return NAME[m.piece][0].toUpperCase()+NAME[m.piece].slice(1)+(cap?' takes on ':' to ')+m.to+(m.promotion?' and becomes a '+NAME[m.promotion]:'')+(m.san.includes('#')?', checkmate':m.san.includes('+')?', check':'')}

// ---- reader: recorded narration for any block marked data-say, with a small player
const Reader={au:null,have:{},full:{},man:{},list:[],i:-1,on:false,single:null,
 async init(){this.au=new Audio();this.au.preload='auto';try{const j=await getT('audio/have.json?v='+BUILD,'json',8000);this.have=j.have||{};this.full=j.full||{};this.man=j.hash||{}}catch(e){}
  this.au.addEventListener('ended',()=>this.ended());this.au.addEventListener('error',()=>this.ended());
  $('#pPlay').onclick=()=>this.toggle();$('#pNext').onclick=()=>this.skip(1);$('#pPrev').onclick=()=>this.skip(-1);$('#pStop').onclick=()=>this.stop();
  $('#btnRead').onclick=()=>{if(this.on)this.stop();else this.from(null)};
  document.addEventListener('dblclick',e=>{const b=e.target.closest('[data-say]');if(b&&!e.target.closest('button,a,input,select,textarea')){e.preventDefault();this.from(b)}});
  let lt=0,le=null;document.addEventListener('touchend',e=>{const b=e.target.closest&&e.target.closest('[data-say]');if(!b||e.target.closest('button,a,input,select,textarea'))return;const t=Date.now();if(le===b&&t-lt<330){e.preventDefault();this.from(b);lt=0}else{lt=t;le=b}},{passive:false});
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.reading');if(b&&this.on&&!e.target.closest('button,a'))this.toggle()})},
 url(key){const v=VOX[S.voice][0];const pick=(this.have[v]&&this.have[v][key])?v:((this.have.heart&&this.have.heart[key])?'heart':null);return pick?`audio/${pick}/${key}.mp3?h=${this.man[key]||BUILD}`:null},
 has(key){return !!this.url(key)},
 one(key){return new Promise(res=>{this.stop();const u=this.url(key);if(!u||!S.sound){res(false);return}this.single=res;this.au.src=u;const p=this.au.play();if(p&&p.catch)p.catch(()=>{const c=this.single;this.single=null;if(c)c(false)})})},
 async seq(keys){for(const k of keys){if(!(await this.one(k)))return false}return true},
 blocks(){const sh=$('#sheet'),root=sh.classList.contains('on')?sh:$('.scr.on');return $$('[data-say]',root).filter(e=>e.offsetParent!==null&&this.has(e.dataset.say))},
 from(el){Voice.stop();this.stop();this.list=this.blocks();if(!this.list.length){toast(S.sound?'Nothing to read on this screen yet.':'Sound is off. Turn it on in the menu.');return}let i=el?this.list.indexOf(el):0;if(i<0)i=0;this.on=true;$('#player').classList.add('on');$('#btnRead').setAttribute('aria-pressed','true');this.play(i)},
 play(i){if(i<0||i>=this.list.length){this.stop();return}this.i=i;const b=this.list[i];$$('.reading').forEach(e=>e.classList.remove('reading'));b.classList.add('reading');$('#plabel').textContent=b.textContent.trim().slice(0,60);
  const r=b.getBoundingClientRect();if(r.top<60||r.bottom>innerHeight-140)b.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});
  this.au.src=this.url(b.dataset.say);const p=this.au.play();$('#pIcon').setAttribute('href','#i-pause');if(p&&p.catch)p.catch(()=>{})},
 ended(){if(this.single){const c=this.single;this.single=null;c(true);return}if(this.on)this.play(this.i+1)},
 toggle(){if(!this.on)return;if(this.au.paused){this.au.play().catch(()=>{});$('#pIcon').setAttribute('href','#i-pause')}else{this.au.pause();$('#pIcon').setAttribute('href','#i-play')}},
 skip(d){if(this.on)this.play(Math.max(0,this.i+d))},
 stop(){try{this.au.pause()}catch(e){}if(this.single){const c=this.single;this.single=null;c(false)}this.on=false;this.i=-1;$('#player').classList.remove('on');$('#btnRead').setAttribute('aria-pressed','false');$$('.reading').forEach(e=>e.classList.remove('reading'))}
};

// ---- chess engine (Stockfish 18 in a worker): one search at a time, with priorities
const Engine={w:null,ready:false,dead:false,cur:null,q:[],boots:0,said:false,hello:false,
 boot(){if(this.w||this.dead)return;if(++this.boots>4){this.dead=true;this.flush();return}
  try{this.w=new Worker('sf/stockfish-18-lite-single.js');this.w.onmessage=e=>this.on(String(e.data));this.w.onerror=()=>{this.w=null;this.ready=false;this.dead=true;this.flush();toast('The chess engine could not start on this device. Lessons still work; move ratings do not.',6000)};this.w.postMessage('uci');this.w.postMessage('isready')}catch(e){this.dead=true}},
 // a search that never comes back must not leave a lesson waiting: start a fresh engine and carry on
 reset(){try{if(this.w)this.w.terminate()}catch(e){}this.w=null;this.ready=false;this.cur=null;this.boot()},
 fin(j,v){if(j.done)return;j.done=true;clearTimeout(j.tm);clearTimeout(j.wd);j.res(v)},
 out(j){return j.o.fb?this.fb(j.fen,j.o):null},
 flush(){const all=this.q.concat(this.cur?[this.cur]:[]);this.q=[];this.cur=null;all.forEach(j=>this.fin(j,this.out(j)))},
 on(l){if(l==='readyok'&&!this.ready){this.ready=true;this.boots=0;this.slow=false;this.pump();return}const j=this.cur;if(!j)return;
  if(l.startsWith('info')&&l.includes(' pv ')&&!l.includes('bound')){const mp=+(l.match(/ multipv (\d+)/)||[0,1])[1],cp=l.match(/ score cp (-?\d+)/),mt=l.match(/ score mate (-?\d+)/),d=+(l.match(/ depth (\d+)/)||[0,0])[1],pv=l.split(' pv ')[1].trim().split(/\s+/);j.lines[mp-1]={uci:pv[0],pv,depth:d,cp:cp?+cp[1]:null,mate:mt?+mt[1]:null}}
  else if(l.startsWith('bestmove')){this.cur=null;clearTimeout(j.wd);if(j.aborted){if(j.requeue&&!j.done)this.add(j);else this.fin(j,null)}else{const bm=l.split(' ')[1],seen={};for(const x of j.lines.filter(Boolean)){const o=seen[x.uci];if(!o||x.depth>o.depth)seen[x.uci]=x}const out=Object.values(seen).sort((a,b)=>cpOf(b)-cpOf(a)),i=out.findIndex(x=>x.uci===bm);if(i>0)out.unshift(out.splice(i,1)[0]);if(!out.length&&bm&&bm!=='(none)')out.push({uci:bm,pv:[bm],depth:0,cp:0,mate:null});this.fin(j,out)}this.pump()}},
 add(j){j.aborted=false;j.lines=[];const i=this.q.findIndex(x=>x.pri<j.pri);if(i<0)this.q.push(j);else this.q.splice(i,0,j)},
 pump(){if(!this.ready||this.cur||!this.q.length)return;const j=this.cur=this.q.shift(),o=j.o,w=this.w;
  j.wd=setTimeout(()=>{if(this.cur===j){this.cur=null;this.fin(j,this.out(j));this.reset()}},(o.ms||800)+9000);
  w.postMessage('setoption name MultiPV value '+(o.multipv||1));w.postMessage('setoption name Skill Level value '+(o.skill==null?20:o.skill));
  w.postMessage('position fen '+j.fen);w.postMessage('go'+(o.depth?' depth '+o.depth:'')+' movetime '+(o.ms||800)+(o.searchmoves&&o.searchmoves.length?' searchmoves '+o.searchmoves.join(' '):''))},
 // a move the lesson cannot go on without (o.fb): after a fair wait, answer with a quick move worked out without the engine
 late(j){if(j.done)return;const i=this.q.indexOf(j);if(i>=0)this.q.splice(i,1);const was=this.cur===j;this.fin(j,this.fb(j.fen,j.o));if(was){this.cur=null;this.reset()}else if(!this.ready)this.slow=true;
  if(!this.said){this.said=true;toast('The chess engine is still loading. Quick moves are used until it is ready.',5000)}},
 run(fen,o){o=o||{};this.boot();if(this.dead)return Promise.resolve(o.fb?this.fb(fen,o):null);
  if(!this.ready&&!this.hello&&(o.group==='end'||o.group==='play')){this.hello=true;toast('Getting the chess engine ready…',2600)}
  return new Promise(res=>{const j={fen,o,res,group:o.group||'x',pri:o.pri||0,requeue:!!o.requeue};if(o.fb)j.tm=setTimeout(()=>this.late(j),this.ready?(o.ms||800)+5000:(this.slow?1200:(o.wait||8000)));
   this.add(j);const c=this.cur;if(c&&!c.aborted&&c.pri<j.pri){c.aborted=true;this.w.postMessage('stop')}this.pump()})},
 cancel(group){this.q=this.q.filter(j=>{if(j.group===group){this.fin(j,null);return false}return true});const c=this.cur;if(c&&c.group===group&&!c.aborted){c.aborted=true;c.requeue=false;this.w.postMessage('stop')}},
 fb(fen,o){try{const g=new Chess(fen),V={p:100,n:300,b:310,r:500,q:900,k:0},
   ev=x=>{let s=0;for(const row of x.board())for(const p of row)if(p)s+=(p.color===x.turn()?1:-1)*V[p.type];return s},
   nm=(x,d)=>{if(x.in_checkmate())return -100000;if(x.in_stalemate()||x.insufficient_material())return 0;if(!d)return ev(x);let b=-1e9;for(const m of x.moves()){x.move(m);const v=-nm(x,d-1);x.undo();if(v>b)b=v}return b},
   sm=o.searchmoves&&o.searchmoves.length?o.searchmoves:null,out=[];
   for(const m of g.moves({verbose:true})){const u=m.from+m.to+(m.promotion||'');if(sm?!sm.includes(u):(m.promotion&&m.promotion!=='q'))continue;g.move(m);const v=-nm(g,1)+Math.random()*8;g.undo();
    out.push({uci:u,pv:[u],depth:1,cp:Math.abs(v)>90000?null:Math.round(v),mate:v>90000?1:v<-90000?-1:null,fb:true})}
   out.sort((a,b)=>cpOf(b)-cpOf(a));return out.slice(0,Math.max(1,o.multipv||1))}catch(e){return null}}
};
const wpct=l=>l.mate!=null?(l.mate>0?99:1):Math.max(1,Math.min(99,Math.round(50+50*(2/(1+Math.exp(-0.00368208*(l.cp||0)))-1))));
const cpOf=l=>l.mate!=null?(l.mate>0?100000-l.mate:-100000-l.mate):(l.cp||0);
const kind=(p,top)=>p>=top-2?'g':p>=top-12?'y':'r';
const KCOL={g:'#2fbf71',y:'#f2b830',r:'#e2483d',b:'#3f98f5',h:'#3f98f5'};

let DATA=null,NAMES=null;
const loadData=()=>getT('data/lessons.json?v='+BUILD,'json',12000).then(j=>{DATA=j});
const loadNames=()=>NAMES?Promise.resolve(NAMES):getT('data/names.json?v='+BUILD,'json',12000).then(j=>(NAMES=j)).catch(()=>(NAMES={}));

// ===== the one board: 64 fixed buttons; tap, drag and keys all work =====
const BUZZ={p:8,n:[10,30,10],b:14,r:22,q:[14,20,24],k:40};
const Board={wrap:null,el:null,sq:{},flip:false,game:null,sel:null,targets:[],last:null,locked:false,pOpen:false,h:{},lastTap:0,press:null,hov:null,alive:false,
 init(){this.wrap=$('#bw');this.el=$('#board');this.build();const w=this.wrap;
  w.addEventListener('pointerdown',e=>this.down(e));
  window.addEventListener('pointermove',e=>this.moveEv(e),{passive:true});
  window.addEventListener('pointerup',e=>this.up(e));
  window.addEventListener('pointercancel',()=>this.cancel());
  w.addEventListener('click',e=>{const b=e.target.closest('.sq');if(!b||Date.now()-this.lastTap<600)return;this.tap(b.dataset.sq)});
  w.addEventListener('keydown',e=>this.key(e));
  w.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&this.hov){this.hov=null;if(this.h.hover)this.h.hover(null)}});
  w.addEventListener('contextmenu',e=>e.preventDefault());
  w.addEventListener('dblclick',e=>e.preventDefault())},
 build(){this.el.innerHTML='';this.sq={};for(let y=0;y<8;y++)for(let x=0;x<8;x++){const f=this.flip?7-x:x,r=this.flip?y+1:8-y,s=FILES[f]+r;const b=document.createElement('button');b.type='button';b.className='sq'+((f+r)%2===0?' l':'');b.dataset.sq=s;{const i=y*8+x;b.style.backgroundPosition=`${(i*7%6)*20}% ${((i*5+3)%6)*20}%`}b.tabIndex=(x===0&&y===7)?0:-1;
   b.innerHTML='<span class="pc"><span class="eyes"><i></i><i></i></span></span>'+(y===7?`<span class="cf">${FILES[f]}</span>`:'')+(x===0?`<span class="cr">${r}</span>`:'');this.el.appendChild(b);this.sq[s]=b}},
 setFlip(f){f=!!f;if(f===this.flip)return;this.flip=f;this.build();this.render()},
 xy(s){let x=FILES.indexOf(s[0]),y=8-(+s[1]);if(this.flip){x=7-x;y=7-y}return [x,y]},
 at(x,y){const el=document.elementFromPoint(x,y),b=el&&el.closest&&el.closest('.sq');return b&&this.wrap.contains(b)?b.dataset.sq:null},
 render(){const g=this.game;if(!g)return;$$('.ghost.mv',this.wrap).forEach(x=>x.remove());
  for(const s in this.sq){const b=this.sq[s],p=g.get(s),pc=b.firstChild,cls=p?'pc on '+p.color+p.type.toUpperCase():'pc';if(pc.className!==cls)pc.className=cls;pc.style.visibility='';
   b.setAttribute('aria-label',s+', '+(p?(p.color==='w'?'white ':'black ')+NAME[p.type]:'empty'))}
  this.marks()},
 marks(){const g=this.game;if(!g)return;for(const s in this.sq)this.sq[s].classList.remove('last','sel','tgt','cap','chk','over');
  if(this.last){for(const s of [this.last.from,this.last.to])if(this.sq[s])this.sq[s].classList.add('last')}
  if(g.in_check()){const t=g.turn();for(const s in this.sq){const p=g.get(s);if(p&&p.type==='k'&&p.color===t)this.sq[s].classList.add('chk')}}
  if(this.sel&&this.sq[this.sel]){this.sq[this.sel].classList.add('sel');for(const m of this.targets)this.sq[m.to].classList.add(m.flags.includes('c')||m.flags.includes('e')?'cap':'tgt')}},
 canPick(s){const p=this.game&&this.game.get(s);return !!p&&(!this.h.canPick||this.h.canPick(s,p))},
 down(e){if(e.button>0)return;const b=e.target.closest&&e.target.closest('.sq');if(!b)return;const s=b.dataset.sq;this.press={id:e.pointerId,s,x:e.clientX,y:e.clientY,drag:false,type:e.pointerType,can:!this.locked&&!this.pOpen&&this.canPick(s)}},
 moveEv(e){const p=this.press;
  if(!p){if(e.pointerType==='mouse'&&this.h.hover&&!this.locked){const t=e.target&&e.target.closest?e.target.closest('.sq'):null,s=t&&this.wrap.contains(t)?t.dataset.sq:null;if(s!==this.hov){this.hov=s;this.h.hover(s)}}return}
  if(e.pointerId!==p.id)return;
  if(!p.drag){if(!p.can||Math.hypot(e.clientX-p.x,e.clientY-p.y)<9)return;p.drag=true;if(this.sel!==p.s)this.select(p.s);const pc=this.sq[p.s].firstChild,g=document.createElement('div');g.className=pc.className+' ghost held';pc.classList.add('drag');this.wrap.appendChild(g);p.g=g}
  const r=this.wrap.getBoundingClientRect(),bw=this.wrap.clientLeft,sz=(r.width-2*bw)/8,touch=p.type!=='mouse';
  p.g.style.transform=`translate(${e.clientX-r.left-bw-sz/2}px,${e.clientY-r.top-bw-sz/2-(touch?sz*.8:0)}px) scale(${touch?1.7:1.15})`;
  const over=this.at(e.clientX,e.clientY);if(over!==p.over){if(p.over&&this.sq[p.over])this.sq[p.over].classList.remove('over');p.over=over;if(over&&over!==p.s)this.sq[over].classList.add('over')}},
 up(e){const p=this.press;if(!p||e.pointerId!==p.id)return;this.press=null;this.lastTap=Date.now();
  if(p.drag){const to=this.at(e.clientX,e.clientY);this.endDrag(p);if(to&&to!==p.s){if(this.targets.some(m=>m.to===to))this.tryMove(p.s,to);else this.select(null)}return}
  if(this.at(e.clientX,e.clientY)===p.s)this.tap(p.s)},
 endDrag(p){if(p.g)p.g.remove();this.sq[p.s].firstChild.classList.remove('drag');if(p.over&&this.sq[p.over])this.sq[p.over].classList.remove('over')},
 cancel(){const p=this.press;if(!p)return;this.press=null;if(p.drag)this.endDrag(p)},
 tap(s){if(this.pOpen)return;if(this.h.tap&&this.h.tap(s)===true)return;if(this.locked||!this.game)return;
  if(this.sel){if(s===this.sel){this.select(null);return}if(this.targets.some(m=>m.to===s)){this.tryMove(this.sel,s);return}}
  this.select(this.canPick(s)?s:null)},
 select(s){this.sel=s;this.targets=s?this.game.moves({square:s,verbose:true}):[];this.marks();if(s){SFX.tick();hap(BUZZ[this.game.get(s).type])}if(this.h.select)this.h.select(s)},
 async tryMove(from,to){const p=this.game.get(from);let promotion;
  if(p&&p.type==='p'&&(to[1]==='8'||to[1]==='1')){promotion=await this.promo(p.color);if(!promotion){this.select(null);return}}
  this.sel=null;this.targets=[];this.marks();if(this.h.move)this.h.move({from,to,promotion})},
 promo(c){return new Promise(res=>{const box=$('#promo');box.innerHTML=['q','n','r','b'].map(t=>`<button type="button" data-p="${t}" aria-label="${NAME[t]}"><span class="pc on ${c+t.toUpperCase()}"></span></button>`).join('');box.hidden=false;this.pOpen=true;
  const done=v=>{box.hidden=true;box.onclick=null;this.pOpen=false;document.removeEventListener('keydown',onKey);res(v)},onKey=e=>{if(e.key==='Escape')done(null)};
  document.addEventListener('keydown',onKey);box.onclick=e=>{const b=e.target.closest('button');if(b)done(b.dataset.p)};box.querySelector('button').focus()})},
 key(e){const b=e.target.closest&&e.target.closest('.sq');if(!b)return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(d){e.preventDefault();let [x,y]=this.xy(b.dataset.sq);x=Math.max(0,Math.min(7,x+d[0]));y=Math.max(0,Math.min(7,y+d[1]));const n=this.el.children[y*8+x];$$('.sq[tabindex="0"]',this.el).forEach(q=>{q.tabIndex=-1});n.tabIndex=0;n.focus()}
  else if(e.key==='Escape'&&this.sel)this.select(null)},
 // show a move that has just been made on the game
 show(m,o){o=o||{};this.sel=null;this.targets=[];this.last=m;this.render();const cap=m.flags.includes('c')||m.flags.includes('e');
  if(!o.quiet){if(cap)SFX.capture();else SFX.move();if(m.san.includes('+')||m.san.includes('#'))SFX.check();hap(cap?[20,30,20]:12)}
  if(!calm()&&!o.instant){this.fly(m.color+m.piece.toUpperCase(),m.from,m.to,o.ms);if(m.flags.includes('k')||m.flags.includes('q')){const r=m.color==='w'?'1':'8',k=m.flags.includes('k');this.fly(m.color+'R',(k?'h':'a')+r,(k?'f':'d')+r,o.ms)}}
  this.look(m.to);if(XR)xray();announce((m.color==='w'?'White: ':'Black: ')+moveWords(m))},
 fly(cls,from,to,ms){ms=ms||210;const pc=this.sq[to].firstChild,[a,b]=this.xy(from),[c,d]=this.xy(to),g=document.createElement('div');g.className='pc on '+cls+' ghost mv';g.style.transform=`translate(${a*100}%,${b*100}%)`;this.wrap.appendChild(g);pc.style.visibility='hidden';
  g.getBoundingClientRect();g.style.transition=`transform ${ms}ms cubic-bezier(.2,.8,.3,1)`;g.style.transform=`translate(${c*100}%,${d*100}%)`;
  setTimeout(()=>{if(!g.isConnected)return;g.remove();pc.style.visibility='';if(this.alive){const q=this.sq[to];q.classList.add('hop');setTimeout(()=>q.classList.remove('hop'),470)}},ms+25)},
 ctr(s){const [x,y]=this.xy(s);return [x*100+50,y*100+50]},
 arrows(list){let h='';for(const a of list||[]){const [x1,y1]=this.ctr(a.from),[x2,y2]=this.ctr(a.to),dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,w=a.w||(a.kind==='g'?17:12),hl=w*2.2,hw=w*1.5,col=KCOL[a.kind]||a.kind;
   const sx=x1+ux*26,sy=y1+uy*26,tx=x2-ux*4,ty=y2-uy*4,ex=tx-ux*hl,ey=ty-uy*hl;
   const dash=a.kind==='r'?` stroke-dasharray="${w*1.5} ${w*1.4}"`:'';h+=`<g class="a" opacity="${a.o||.9}"><line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#000" stroke-width="${w+6}" stroke-linecap="round"${dash}/><polygon points="${tx},${ty} ${ex-uy*hw},${ey+ux*hw} ${ex+uy*hw},${ey-ux*hw}" fill="${col}" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/><line x1="${sx}" y1="${sy}" x2="${ex+ux*2}" y2="${ey+uy*2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash}/>`;
   if(a.label!=null){const lx=Math.max(34,Math.min(766,x2+ux*30)),ly=Math.max(21,Math.min(779,y2+uy*30));h+=`<g transform="translate(${lx},${ly})"><rect x="-33" y="-20" width="66" height="40" rx="11" fill="${col}" stroke="#000" stroke-width="3.5"/><text y="10.5" text-anchor="middle" font-size="29" font-weight="800" font-family="system-ui,-apple-system,sans-serif" fill="#000">${esc(a.label)}</text></g>`}
   h+='</g>'}
  $('#arrows').innerHTML=h},
 heat(map){for(const s in this.sq)this.sq[s].style.boxShadow=map&&map[s]?`inset 0 0 0 99px ${map[s]}`:''},
 setAlive(on){this.alive=!!on&&!calm();this.wrap.classList.toggle('alive',this.alive)},
 look(t){if(!this.alive||!t)return;const [tx,ty]=this.xy(t);for(const s in this.sq){const e=this.sq[s].firstChild.firstChild,[x,y]=this.xy(s);e.style.setProperty('--lx',Math.sign(tx-x)*24+'%');e.style.setProperty('--ly',Math.sign(ty-y)*22+'%')}},
 wiggle(s,ms){const b=this.sq[s];if(!b)return;b.classList.add('wig');setTimeout(()=>b.classList.remove('wig'),ms||1700)},
 burst(t,s,cls){if(calm())return;const d=document.createElement('div');d.className='burst '+(cls||'');d.textContent=t;const [x,y]=s?this.xy(s):[3.5,3.5];d.style.left=Math.max(24,Math.min(76,x*12.5+6.25))+'%';d.style.top=Math.max(18,Math.min(82,y*12.5+6.25))+'%';this.wrap.appendChild(d);setTimeout(()=>d.remove(),1050)},
 // a comic speech balloon from the piece on a square
 say(sq,text,ms){$$('.balloon',this.wrap).forEach(b=>b.remove());if(!text||!this.sq[sq])return;const d=document.createElement('div');d.className='balloon';d.textContent=text;this.wrap.appendChild(d);const [x,y]=this.xy(sq),W=this.wrap.clientWidth,c=W/8,bw=d.offsetWidth,bh=d.offsetHeight,cx=(x+.5)*c,dn=y<2;let l=Math.max(2,Math.min(W-bw-2,cx-bw/2));
  if(dn)d.classList.add('dn');d.style.transform=`translate(${l}px,${dn?(y+1)*c+6:y*c-bh-6}px)`;d.style.setProperty('--tx',Math.max(12,Math.min(bw-12,cx-l))+'px');if(ms)setTimeout(()=>d.remove(),ms)},
 fx(n,ms){if(calm())return Promise.resolve();const w=this.wrap;w.classList.remove(n);void w.offsetWidth;w.classList.add(n);return new Promise(r=>setTimeout(()=>{w.classList.remove(n);r()},ms))},
 card(html){this.uncard();const d=document.createElement('div');d.className='card';d.innerHTML=html;this.wrap.appendChild(d);return d},
 uncard(){$$('.card',this.wrap).forEach(c=>c.remove())},
 ghost(cls,from,to){const g=document.createElement('div');g.className='pc on '+cls+' ghost fade';const [a,b]=this.xy(from),[c,d]=this.xy(to);g.style.transform=`translate(${a*100}%,${b*100}%)`;this.wrap.appendChild(g);g.getBoundingClientRect();g.style.transform=`translate(${c*100}%,${d*100}%)`;return g},
 clearGhosts(){$$('.ghost.fade',this.wrap).forEach(g=>g.remove())},
 clear(){this.arrows([]);this.heat(null);this.clearGhosts();this.uncard();this.say();this.sel=null;this.targets=[];for(const s in this.sq)this.sq[s].classList.remove('wig','hop')}
};

// ---- attack maps and a plain-words reason for any move ----
const VAL={p:1,n:3,b:3,r:5,q:9,k:100};
const A={
 grid(g){const b=g.board(),o={};for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(b[y][x])o[FILES[x]+(8-y)]=b[y][x];return o},
 from(G,s){const p=G[s];if(!p)return [];const x=FILES.indexOf(s[0]),y=+s[1],out=[],add=(dx,dy)=>{const nx=x+dx,ny=y+dy;if(nx<0||nx>7||ny<1||ny>8)return null;const t=FILES[nx]+ny;out.push(t);return t},ray=(dx,dy)=>{for(let i=1;i<8;i++){const t=add(dx*i,dy*i);if(!t||G[t])break}};
  if(p.type==='p'){const d=p.color==='w'?1:-1;add(-1,d);add(1,d)}
  else if(p.type==='n')[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]].forEach(v=>add(v[0],v[1]));
  else if(p.type==='k')[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]].forEach(v=>add(v[0],v[1]));
  else{if(p.type!=='b')[[1,0],[-1,0],[0,1],[0,-1]].forEach(v=>ray(v[0],v[1]));if(p.type!=='r')[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(v=>ray(v[0],v[1]))}
  return out},
 by(G,t,c){const out=[];for(const s in G)if(G[s].color===c&&this.from(G,s).includes(t))out.push(s);return out},
 // first two pieces along the line from s through t
 behind(G,s,t){const dx=Math.sign(FILES.indexOf(t[0])-FILES.indexOf(s[0])),dy=Math.sign(+t[1]-+s[1]);let x=FILES.indexOf(t[0])+dx,y=+t[1]+dy;while(x>=0&&x<8&&y>=1&&y<=8){const q=FILES[x]+y;if(G[q])return q;x+=dx;y+=dy}return null}
};
function explain(fenBefore,m,prev){
 const b0=new Chess(fenBefore),G0=A.grid(b0),b1=new Chess(fenBefore);b1.move({from:m.from,to:m.to,promotion:m.promotion});const G1=A.grid(b1),me=m.color,op=me==='w'?'b':'w',pt=m.promotion||m.piece,cap=m.flags.includes('c')||m.flags.includes('e'),R=(t,k)=>({text:t,keys:k||[]});
 const cn=t=>NAME[t],K=t=>'pc-'+t.toUpperCase(),n0=Object.keys(G0).length,home=me==='w'?'1':'8';
 if(m.san.includes('#'))return R('',[]);
 if(m.flags.includes('k')||m.flags.includes('q'))return R('King to safety.',['x-safe']);
 const att=A.from(G1,m.to).filter(t=>G1[t]&&G1[t].color===op),chk=m.san.includes('+');
 if(chk){const kq=Object.keys(G1).find(s=>G1[s].type==='k'&&G1[s].color===op),ch=A.by(G1,kq,me);if(ch.length>1)return R('Double check.',['x-double']);if(ch.length===1&&ch[0]!==m.to)return R('Discovered check.',['x-discover'])}
 if(m.promotion==='q')return R('A new queen.',['x-newqueen']);
 if(b0.in_check()&&!cap&&m.piece!=='k')return R('Blocks the check.',['x-blocks']);
 const big=att.filter(t=>G1[t].type!=='p'&&(VAL[G1[t].type]>VAL[pt]||!A.by(G1,t,op).length)).sort((a,c)=>VAL[G1[c].type]-VAL[G1[a].type]);
 if(big.length>=2&&pt!=='q'&&pt!=='k'){const a=G1[big[0]].type,c=G1[big[1]].type;return R(`Forks the ${cn(a)} and the ${cn(c)}.`,['x-fork','the',K(a),'and-the',K(c)])}
 if(cap){const v=m.captured,defended=A.by(G1,m.to,op).length>0;
  if(prev&&prev.to===m.to&&(prev.flags.includes('c')||prev.flags.includes('e')))return R('Takes back.',['x-back']);
  if(VAL[m.piece]>VAL[v]+1&&defended)return R('A sacrifice.',['x-sac']);
  if(!defended||VAL[v]>VAL[m.piece])return R(`Wins the ${cn(v)}.`,['x-wins',K(v)])}
 if(!cap&&pt!=='k'&&pt!=='p'&&A.by(G1,m.to,op).some(s=>VAL[G1[s].type]<VAL[pt])&&!m.san.includes('+')){/* stepping on to an attacked square: say nothing clever */}
 if('brq'.includes(pt)){for(const t of att){const bh=A.behind(G1,m.to,t);if(bh&&G1[bh].color===op&&(G1[bh].type==='k'||(G1[bh].type==='q'&&G1[t].type!=='q'))&&G1[t].type!=='p'&&G1[t].type!=='k')return R(`Pins the ${cn(G1[t].type)} to the ${cn(G1[bh].type)}.`,['x-pins',K(G1[t].type),G1[bh].type==='k'?'x-toking':'x-toqueen'])}}
 if(big.length&&!chk){const t=G1[big[0]].type;if(m.piece==='p')return R(`Kicks the ${cn(t)}.`,['x-kicks',K(t)]);if(t!=='k')return R(`Attacks the ${cn(t)}.`,['x-attacks',K(t)])}
 if(!cap&&A.by(G0,m.from,op).length&&!A.by(G1,m.to,op).length&&m.piece!=='p'&&m.piece!=='k')return R('Steps out of danger.',['x-escapes']);
 if(m.piece==='p'&&!cap){const f=m.to[0],r=+m.to[1],adv=me==='w'?r:9-r;
  if('de'.includes(f)&&(r===4||r===5))return R('Takes the centre.',['x-centre']);
  if('cf'.includes(f)&&(r===4||r===5)&&adv===4)return R('Strikes at the centre from the side.',['x-side']);
  const passed=!Object.keys(G1).some(s=>G1[s].type==='p'&&G1[s].color===op&&Math.abs(FILES.indexOf(s[0])-FILES.indexOf(f))<=1&&(me==='w'?+s[1]>r:+s[1]<r));
  if(passed&&adv>=5)return R('The passed pawn marches.',['x-passed']);
  for(const t of ['b','q']){const s=Object.keys(G0).find(q=>G0[q].type===t&&G0[q].color===me&&q[1]===home&&A.from(G1,q).length>A.from(G0,q).length+1);if(s&&adv<=3)return R(`Opens a line for the ${cn(t)}.`,['x-opens',K(t)])}
  const kq=Object.keys(G1).find(s=>G1[s].type==='k'&&G1[s].color===me);if('gh'.includes(f)&&adv===3&&kq&&'gh'.includes(kq[0])&&kq[1]===home)return R('Gives the king a window.',['x-window']);
  if('cde'.includes(f)&&adv===3)return R('Supports the centre.',['x-supports']);
  return R('Gains space.',['x-space'])}
 if(pt==='b'&&'bg'.includes(m.to[0])&&(m.to[1]==='2'||m.to[1]==='7')&&m.from[1]===home)return R('On to the long diagonal.',['x-long']);
 if((pt==='b'||pt==='q'||pt==='n')&&n0>=24){const weak=me==='w'?'f7':'f2',ek=G1[me==='w'?'e8':'e1'];if(ek&&ek.type==='k'&&A.from(G1,m.to).includes(weak)&&(pt!=='n'||m.to[1]===(me==='w'?'5':'4')))return R(`Aims at ${weak}, the weakest square.`,['x-aims','sq-'+weak,'_','x-weak'])}
 if(pt==='q'&&m.from===(me==='w'?'d1':'d8'))return R('The queen comes out.',['x-queen-out']);
 if((pt==='n'||pt==='b')&&m.from[1]===home&&n0>=20)return R('Develops.',['x-develop']);
 if(pt==='r'){if(m.to[1]===(me==='w'?'7':'2'))return R('Lands on the seventh rank.',['x-seventh']);if(!Object.keys(G1).some(s=>G1[s].type==='p'&&s[0]===m.to[0])&&m.from[0]!==m.to[0])return R('Takes the open file.',['x-openfile'])}
 if(pt==='k'&&n0<=12&&(me==='w'?+m.to[1]>+m.from[1]:+m.to[1]<+m.from[1]))return R('The king steps up.',['x-kingup']);
 if(!cap){const newDef=A.from(G1,m.to).filter(t=>G1[t]&&G1[t].color===me&&G1[t].type!=='k'&&A.by(G1,t,op).length&&A.by(G0,t,me).length<A.by(G1,t,me).length);if(newDef.length){const t=G1[newDef[0]].type;return R(`Defends the ${cn(t)}.`,['x-defends',K(t)])}}
 return R('',[])}

// ===== the game, the coach strip, the story intro and every way of playing =====
let G=new Chess(),M=null,RUN=0,XR=false;
const Modes={};
const PT={p:'The Foot Soldier',n:'The Cavalier',b:'The Gunner',r:'The Tower',q:'The Queen',k:'The King'};
const strip=s=>s.replace(/[+#!?]/g,''), mvU=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}), uci=m=>m.from+m.to+(m.promotion||'');
const lastMove=()=>{const h=G.history({verbose:true});return h.length?h[h.length-1]:null};
const sideName=c=>c==='w'?'White':'Black';
function setHead(t,s){$('#bttl').textContent=t;$('#bsub').textContent=s||''}
function coach(title,msg,o){o=o||{};$('#coach').classList.remove('open');$('#ctitle').textContent=title;$('#cmsg').textContent=msg||'';const p=$('#port');p.className='port '+(o.color||'w');p.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#c-${o.piece||'k'}"/></svg>`}
function setActs(list){const el=$('#acts');el.classList.toggle('six',list.length>5);el.innerHTML=list.map((a,i)=>`<button type="button" data-i="${i}"${a.pri?' class="pri"':''}${a.on!=null?` aria-pressed="${!!a.on}"`:''}${a.aria?` aria-label="${esc(a.aria)}"`:''}>${a.emo?`<span class="emo" aria-hidden="true">${a.emo}</span>`:ic(a.icon)}<span>${esc(a.label)}</span></button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(b){ac();list[+b.dataset.i].fn()}}}
function evalBar(w){const e=$('#evb');e.style.visibility=w==null?'hidden':'';if(w==null)return;$('#evb i').style.width=Math.max(3,Math.min(97,w))+'%';$('#evb').setAttribute('aria-label',`Balance: White ${Math.round(w)} percent`)}
function bursts(m){if(m.san.includes('#'))Board.burst('MATE!',m.to,'red');else if(m.san.includes('+'))Board.burst('CHECK!',m.to,'red');}
const BAL={'x-safe':'Safe at last!','x-double':'Double check!','x-discover':'Surprise! Check!','x-newqueen':'I am a queen now!','x-blocks':'I block the check!','x-fork':'Fork! Two at once!','x-back':'I take back!','x-sac':'A sacrifice!','x-wins':'Got the $!','x-pins':'Pinned! Do not move!','x-kicks':'Shoo, $!','x-attacks':'I am after the $!','x-escapes':'Out of danger!','x-centre':'The centre is mine!','x-side':'I hit the centre from the side!','x-passed':'Nobody can stop me!','x-opens':'Come out, $!','x-window':'Fresh air for the king!','x-supports':'I hold the centre!','x-space':'More room for us!','x-long':'The long diagonal is mine!','x-aims':'I see $!','x-queen-out':'Here I come!','x-develop':'Ready for battle!','x-seventh':'On the seventh rank!','x-openfile':'This file is mine!','x-kingup':'The king marches!','x-defends':'I have got you, $!'};
function balloon(ex,m){if(m.san.includes('#'))return 'Checkmate!';const k=ex.keys[0];if(!BAL[k])return m.san.includes('+')?'Check!':'';const a=ex.keys.find(x=>x.startsWith('pc-')||x.startsWith('sq-'));return BAL[k].replace('$',a?(a.startsWith('pc-')?NAME[a[3].toLowerCase()]:a.slice(3)):'you')}
// caption, character and voice for one move; resolves to the seconds of speech
function told(fen,m,prev,o){o=o||{};const ex=explain(fen,m,prev),h=G.history().length;if(!$('#bsub').hidden&&M!==Modes.explore)$('#bsub').textContent=Math.ceil(h/2)+(m.color==='w'?'. ':'… ')+m.san;coach(PT[m.piece],moveWords(m)+'.'+(ex.text?' '+ex.text:''),{piece:m.piece,color:m.color});if(Board.alive)bursts(m);Board.say(o.talk&&S.story?m.to:null,o.talk?balloon(ex,m):'');return Voice.say(o.brief?moveKeys(m):[...moveKeys(m),'_',...ex.keys],o.queue)}
function go(name,args){RUN++;Engine.boot();Voice.warm();['map','piece','end','play','tree','review'].forEach(g=>Engine.cancel(g));Voice.stop();Reader.stop();Story.drop();Board.clear();Board.locked=false;if(M&&M.leave)M.leave();M=Modes[name];Board.h=M.h||{};UI.screen('board',name==='hub'?args.k:M.tab);Board.setAlive(S.story&&name!=='setup');M.enter(args||{},RUN)}
const ORD={o:()=>DATA.openings.chapters.flatMap(c=>c.items),p:()=>DATA.plans.groups.flatMap(c=>c.items),e:()=>DATA.endings.groups.flatMap(c=>c.items)};
function nextId(k,after){const list=ORD[k]();if(after){const i=list.indexOf(after);for(let j=1;j<=list.length;j++){const id=list[(i+j)%list.length];if(!ST.done[k][id])return id}return list[(i+1)%list.length]}return list.find(id=>!ST.done[k][id])||list[0]}
const dueList=()=>Object.keys(ST.deck).filter(id=>ST.deck[id].due<=today()&&DATA.openings.items[id]).sort((a,b)=>ST.deck[a].due<ST.deck[b].due?-1:1);
function markDone(k,id,clean){ST.done[k][id]=(ST.done[k][id]||0)+1;if(k==='o'){const d=ST.deck[id]||{n:0};d.n=clean?Math.min(4,d.n+1):Math.max(1,d.n);d.due=addDays(today(),[1,3,7,30][d.n-1]);ST.deck[id]=d;day().reviews++}saveST()}
function wiggleHint(w,strong){if(!w)return;Board.wiggle(w.from);if(strong)Board.arrows([{from:w.from,to:w.to,kind:'g'}])}

// ---- the cinematic: rumble, twist, the pieces wake, then a title card ----
const Story={fin:null,seen:{},
 drop(){if(this.fin){const f=this.fin;this.fin=null;f(null)}},
 async open(o,t){Board.locked=true;
  if(o.auto)use('story');
  if(o.fx&&S.story&&!calm()){Board.setAlive(false);SFX.rumble();hap([70,40,70,40,140]);await Board.fx('rumble',620);if(t!==RUN)return null;
   SFX.whoosh();later(()=>{if(t===RUN){Board.setAlive(true);SFX.pop()}},500);await Board.fx('twist',960);if(t!==RUN)return null}
  else Board.setAlive(S.story);
  const mn=o.mn?Mn.get(o.mn):null;
  const card=Board.card(`${mn?Mn.html(o.mn):(o.scene?`<svg class="scn" viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#sc-${o.scene}"/></svg>`:'')}<small>${esc(o.kicker)}</small><h3${o.title.length>15?' class="long"':''}>${esc(o.title)}</h3>${mn?`<p class="mline" data-say="mn-${o.mn}">${esc(mn.l)}</p>`:''}<p class="plot"${o.say?` data-say="${o.say}"`:''}>${esc(o.plot)}</p><div class="row">${o.btns.map((b,i)=>`<button type="button" class="btn${i?' plain':''}" data-k="${b[0]}">${esc(b[1])}</button>`).join('')}</div>`);
  const over=()=>card.scrollHeight>card.clientHeight+2;
  if(mn){card.classList.add('has-scn','has-mn');if(over())card.classList.add('tight');if(over())card.classList.add('tighter')}
  else if(o.scene){card.classList.add('has-scn');if(over()){card.classList.remove('has-scn');card.firstChild.remove()}}
  SFX.thud();announce(o.title+'. '+(mn?mn.l+' ':'')+o.plot);
  return new Promise(res=>{let done=false;const fin=k=>{if(done)return;done=true;this.fin=null;Reader.stop();Board.uncard();res(t===RUN?k:null)};this.fin=fin;
   card.onclick=e=>{const b=e.target.closest('button');if(b){ac();fin(b.dataset.k)}};
   const says=[mn?'mn-'+o.mn:null,o.say].filter(k=>k&&Reader.has(k));
   if(says.length&&S.sound&&S.speak)Reader.seq(says).then(ok=>{if(ok&&o.auto&&!done)later(()=>fin(o.btns[0][0]),450)})})}
};

// ---- section hubs: what each bottom tab opens on ----
Modes.hub={
 async enter(a,t){const k=this.k=a.k;this.tab=k;G=new Chess();Board.game=G;Board.setFlip(false);Board.last=null;Board.render();evalBar(null);setActs(HUB[k].acts());
  const first=!Story.seen[k];Story.seen[k]=1;const H=HUB[k],info=H.info();setHead(H.title,'');coach(H.title,info.line,{piece:H.piece});
  const pick=await Story.open({kicker:H.kicker,title:H.title,plot:TXT['ui-sec-'+k].replace(/^[^.]+\.\s*/,''),say:first?'ui-sec-'+k:null,scene:H.scene,btns:info.btns,fx:first},t);if(pick==null)return;H.pick(pick,info)}
};
const HUB={
 open:{title:'Cannon Fever',kicker:'Book one · 101 openings',piece:'b',scene:'italian',acts:()=>[{icon:'lib',label:'Library',pri:true,fn:()=>UI.library('o')},{icon:'map',label:'Free map',fn:()=>go('explore')},{icon:'more',label:'More',fn:()=>UI.more()}],
  info(){const due=dueList(),n=Object.keys(ST.done.o).length,id=due[0]||nextId('o'),it=DATA.openings.items[id];return {id,due:!!due.length,line:`${n} of 101 learned${due.length?`, ${due.length} due for review`:''}. Next: ${it.t}.`,btns:[['next',due.length?'Review: '+it.t:'Continue'],['lib','Library'],['map','Free map']]}},
  pick(p,i){if(p==='next')go('lesson',{id:i.id,review:i.due});else if(p==='map')go('explore');else{go('explore');UI.library('o')}}},
 mid:{title:'The Forge',kicker:'Book two · 50 plans and patterns',piece:'n',scene:'pieces',acts:()=>[{icon:'lib',label:'All plans',pri:true,fn:()=>UI.library('p')},{icon:'more',label:'More',fn:()=>UI.more()}],
  info(){const n=Object.keys(ST.done.p).length,id=nextId('p');return {id,line:`${n} of 50 done. Next: ${DATA.plans.items[id].t}.`,btns:[['next','Continue'],['lib','All plans']]}},
  pick(p,i){go('plan',{id:i.id,quiet:p!=='next'});if(p!=='next')UI.library('p')}},
 end:{title:"The King's Walk",kicker:'Book three · 47 endgames',piece:'k',scene:'pawns',acts:()=>[{icon:'lib',label:'All endings',pri:true,fn:()=>UI.library('e')},{icon:'more',label:'More',fn:()=>UI.more()}],
  info(){const n=Object.keys(ST.done.e).length,id=nextId('e');return {id,line:`${n} of 47 done. Next: ${DATA.endings.items[id].t}.`,btns:[['next','Continue'],['lib','All endings']]}},
  pick(p,i){go('ending',{id:i.id,quiet:p!=='next'});if(p!=='next')UI.library('e')}},
 play:{title:'The Table',kicker:'Play',piece:'q',scene:'mates',acts:()=>[{icon:'plus',label:'New game',pri:true,fn:()=>UI.newGame()},{icon:'star',label:'Puzzles',fn:()=>UI.puzzles()},{icon:'more',label:'More',fn:()=>UI.more()}],
  info(){const sv=LS.get('game',null);return {line:sv?'You have a game in progress.':'Pick a level and a colour.',btns:sv?[['resume','Resume game'],['new','New game']]:[['new','New game'],['puz','Puzzles']]}},
  pick(p){if(p==='resume')go('play',{resume:true});else if(p==='puz')UI.puzzles();else UI.newGame()}}
};

// ---- the opening map: move both sides, every move rated ----
Modes.explore={tab:'open',top:null,cache:{},
 h:{canPick:(s,p)=>p.color===G.turn(),move:mv=>Modes.explore.move(mv),select:s=>Modes.explore.select(s),hover:s=>Modes.explore.hover(s)},
 enter(a,t){G=new Chess();if(a.fen)G.load(a.fen);if(a.moves)for(const s of a.moves){if(!G.move(s))break}this.free=!!a.fen;Board.game=G;Board.setFlip(!!a.flip);Board.last=lastMove();Board.render();this.name='';
  setHead(this.free?'Analysis board':'Opening map','');this.acts();coach(this.free?'Analysis board':'The opening map',TXT['ui-map'].replace(/^[^.]+\.\s*/,''),{piece:'b'});this.pos()},
 acts(){setActs([{icon:'undo',label:'Back',fn:()=>this.back()},{icon:'bulb',label:'Best',fn:()=>this.hint()},{icon:'tree',label:'Branches',pri:true,fn:()=>UI.map()},{emo:'🕸️',label:'My web',aria:'My web: save, reopen, change, share or delete your own lines',fn:()=>UI.web()},{icon:'camera',label:'Photo',fn:()=>Vision.snap()},{icon:'more',label:'More',fn:()=>UI.more()}])},
 async pos(){const t=RUN,fen=G.fen();Board.arrows([]);this.top=null;this.tried=new Set();Engine.cancel('piece');Engine.cancel('tree');
  if(!this.free)loadNames().then(N=>{if(t!==RUN||fen!==G.fen())return;const h=G.history();let n='';for(let i=h.length;i>0;i--){if(N[h.slice(0,i).join(' ')]){n=N[h.slice(0,i).join(' ')];break}}this.name=n;setHead('Opening map',n)});
  if(G.game_over()){coach('Game over',G.in_checkmate()?'Checkmate.':'A draw.',{piece:'k'});UI.mapFill();return}
  const r=await Engine.run(fen,{multipv:5,ms:800,depth:16,group:'map',pri:1,requeue:true});if(t!==RUN||fen!==G.fen()||!r||!r.length)return;
  this.top=r.map(l=>({uci:l.uci,p:wpct(l),cp:cpOf(l)}));evalBar(G.turn()==='w'?this.top[0].p:100-this.top[0].p);if(!Board.sel&&!Board.hov)this.topArrows();UI.mapFill()},
 topArrows(){if(!this.top)return;const tp=this.top[0].p;Board.arrows(this.top.slice(0,3).map(x=>({from:x.uci.slice(0,2),to:x.uci.slice(2,4),kind:kind(x.p,tp),label:x.p+'%'})))},
 async piece(s){const fen=G.fen(),t=RUN,key=fen+s,ms=G.moves({square:s,verbose:true});if(!ms.length){Board.arrows([]);return}
  let r=this.cache[key];if(!r){Engine.cancel('piece');const u=[...new Set(ms.filter(m=>!m.promotion||m.promotion==='q').map(uci))];r=await Engine.run(fen,{multipv:u.length,searchmoves:u,ms:Math.min(1000,260+70*u.length),depth:12,group:'piece',pri:2});if(!r||!r.length)return;this.cache[key]=r}
  if(t!==RUN||fen!==G.fen()||(Board.sel||Board.hov)!==s)return;const tp=this.top?this.top[0].p:Math.max(...r.map(wpct));
  Board.arrows(r.map(l=>({from:l.uci.slice(0,2),to:l.uci.slice(2,4),kind:kind(wpct(l),tp),label:wpct(l)+'%'})));
  if(this.top&&this.top[0].uci.slice(0,2)!==s){this.tried.add(s);if(this.tried.size>=2)Board.wiggle(this.top[0].uci.slice(0,2),1400)}},
 select(s){if(s)this.piece(s);else this.topArrows()},
 hover(s){if(Board.sel)return;if(s&&Board.canPick(s))this.piece(s);else this.topArrows()},
 move(mv){const fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;if(this.top){const i=this.top.findIndex(x=>x.uci===uci(m));day().moves++;if(i>=0&&kind(this.top[i].p,this.top[0].p)==='g')day().good++;saveST()}
  Board.show(m);told(fen,m,prev);if(Object.keys(this.cache).length>60)this.cache={};this.pos()},
 play(u){if(M!==this)return;const m=G.moves({verbose:true}).find(x=>uci(x)===u);if(m)this.move(m)},
 back(){if(!G.undo())return;Board.last=lastMove();Board.sel=null;Board.targets=[];Board.render();SFX.tick();this.pos()},
 hint(){if(!this.top){toast('Still thinking…');return}const u=this.top[0].uci;Voice.say(['fb-hint']);wiggleHint({from:u.slice(0,2),to:u.slice(2,4)},true)}
};

// ---- an opening lesson: story, watch, then play it from memory ----
Modes.lesson={tab:'open',
 h:{canPick:(s,p)=>p.color===Modes.lesson.it.s&&p.color===G.turn(),move:mv=>Modes.lesson.move(mv)},
 async enter(a,t){const cu=this.custom=a.custom||null,it=this.it=cu?{t:cu.name,f:'mine',s:cu.s||'w',m:cu.moves,idea:'Your own line from My 🕸️. Play it from memory.',plot:'You spun this thread yourself. Watch it once, then walk it from memory.'}:DATA.openings.items[a.id];this.id=cu?null:a.id;const ch=DATA.openings.chapters.find(c=>c.id===it.f)||{title:'My 🕸️'};this.phase='intro';this.hinted=-1;
  G=new Chess();Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(null);setHead(it.t,ch.title);this.acts();coach(it.t,it.idea,{piece:'k',color:it.s});if(this.id)LS.set('last-o',a.id);
  let pick='try';if(!a.review&&!a.quiet){pick=await Story.open({kicker:ch.title,title:it.t,plot:it.plot,say:this.id?'o-'+a.id:null,mn:this.id?'o-'+a.id:null,scene:it.f,btns:[['watch','Watch'],['try','My turn']],fx:true,auto:true},t);if(pick==null)return}
  if(pick==='watch'){await this.watch(t);if(t!==RUN)return}
  this.practice(t)},
 acts(done){const cu=this.custom;setActs([{icon:'restart',label:'Replay',fn:()=>go('lesson',cu?{custom:cu}:{id:this.id})},{icon:'bulb',label:'Hint',fn:()=>this.hint()},cu?{emo:'🕸️',label:'My web',pri:!!done,fn:()=>UI.web()}:{icon:'lib',label:'Library',fn:()=>UI.library('o')},cu?{icon:'map',label:'Map',fn:()=>Web.open(cu)}:{icon:'next',label:'Next',pri:!!done,fn:()=>go('lesson',{id:nextId('o',this.id)})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 async watch(t){const it=this.it;this.phase='watch';G.reset();Board.last=null;Board.render();coach('Watch first','The pieces show you the line.',{piece:'k',color:it.s});const d0=await Voice.say(['fb-watch']);await sleep(d0*1000+350);if(t!==RUN)return;let prev=null;
  for(let i=0;i<it.m.length;i++){const fen=G.fen(),m=G.move(it.m[i]);if(!m)break;Board.show(m,{ms:380});const d=await told(fen,m,prev,{talk:true});await sleep(Math.max(1150,d*1000+380));if(t!==RUN)return;prev=m}
  await sleep(500)},
 practice(t){const it=this.it;this.phase='play';G.reset();Board.last=null;Board.arrows([]);Board.render();this.i=0;this.errs=0;this.clean=true;
  coach('Your turn',`You are ${sideName(it.s)}. ${it.idea}`,{piece:'k',color:it.s});Voice.say(['fb-your']);this.auto(t)},
 want(){const w=strip(this.it.m[this.i]||'');return G.moves({verbose:true}).find(x=>strip(x.san)===w)},
 auto(t){const it=this.it;if(this.i>=it.m.length){this.finish();return}if((this.i%2===0)===(it.s==='w')){Board.locked=false;return}
  Board.locked=true;later(()=>{if(t!==RUN)return;const fen=G.fen(),prev=lastMove(),m=G.move(it.m[this.i]);this.i++;if(m){Board.show(m);told(fen,m,prev,{brief:true,queue:true})}this.auto(t)},this.i?800:1200)},
 move(mv){const it=this.it,w=this.want(),fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;day().moves++;
  if(w&&uci(m)===uci(w)){Cool.good();day().good++;saveST();this.i++;this.errs=0;Board.arrows([]);Board.show(m);told(fen,m,prev,{brief:true});this.auto(RUN)}
  else{G.undo();Board.render();SFX.bad();hap([30,40,30]);this.errs++;this.clean=false;Cool.slip(.5);saveST();coach('Not that one',this.errs>=2&&w?`Hint: it is a ${NAME[w.piece]} move.`:'Try again. Remember the story.',{piece:'k',color:it.s});Voice.say(['fb-try']);if(this.errs>=2)wiggleHint(w,this.errs>=3)}},
 hint(){if(this.phase!=='play'||Board.locked)return;const w=this.want();if(!w)return;this.clean=false;Voice.say(['fb-hint']);wiggleHint(w,this.hinted===this.i);this.hinted=this.i},
 finish(){Board.locked=true;this.phase='done';if(this.custom){const w=Web.get(this.custom.id);if(w){w.ok=(w.ok||0)+1;Web.store()}day().reviews++;saveST();hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst('LEARNED!',null,'green');Voice.say(['fb-learned'],true)},650);coach('Your line is learned',`${this.clean?'A clean run. ':''}Tap My web to practise another, or Map to change this one.`,{piece:'k',color:this.it.s});this.acts(true);return}markDone('o',this.id,this.clean);const d=ST.deck[this.id],n=[1,3,7,30][d.n-1];hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst('LEARNED!',null,'green');Voice.say(['fb-learned'],true)},650);
  coach('Line learned',`${this.clean?'A clean run. ':''}It comes back for review in ${n} day${n>1?'s':''}. Tap Next for the next story.`,{piece:'k',color:this.it.s});this.acts(true)}
};

// ---- middlegame: a plan shown with ghost moves, or a knock-out to find ----
Modes.plan={tab:'mid',
 h:{canPick:(s,p)=>p.color===G.turn()&&p.color===Modes.plan.it.s,move:mv=>Modes.plan.move(mv)},
 async enter(a,t){const it=this.it=DATA.plans.items[a.id];this.id=a.id;const gr=DATA.plans.groups.find(g=>g.id===it.g),shot=!!it.line;this.i=0;this.errs=0;this.phase='intro';this.hinted=-1;
  G=new Chess(it.fen);Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(null);setHead(it.t,gr.title);this.acts();coach(it.t,it.idea,{piece:'k',color:it.s});
  let pick='try';if(!a.quiet){pick=await Story.open({kicker:'The Forge · '+gr.title,title:it.t,plot:it.idea,say:'p-'+a.id,mn:'p-'+a.id,scene:it.g,btns:shot?[['try','Find it']]:[['watch','Show the plan'],['try','My move']],fx:true,auto:true},t);if(pick==null)return}
  if(pick==='watch'&&!shot){await this.demo(t);if(t!==RUN)return}
  this.phase='play';Board.locked=false;coach('Your move',`${sideName(it.s)} to play. ${shot?'Find the knock-out.':'Make the move that starts the plan.'}`,{piece:'k',color:it.s});Voice.say([it.s==='w'?'fb-wmove':'fb-bmove'])},
 acts(done){const shot=this.it&&this.it.line;setActs([{icon:'restart',label:'Replay',fn:()=>go('plan',{id:this.id})},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'lib',label:'Plans',fn:()=>UI.library('p')},{icon:'next',label:'Next',pri:!!done,fn:()=>go('plan',{id:nextId('p',this.id)})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 nap(ms){return new Promise(r=>{const e=Date.now()+ms,k=()=>this.skip||Date.now()>=e?r():setTimeout(k,60);k()})},
 async demo(t){const it=this.it,B=it.beats.length,N=it.ghost.length,virt={},arr=[];this.phase='demo';this.skip=false;
  // the demo never holds the board: Skip (or a tap on the board) jumps straight to your move
  setActs([{icon:'next',label:'Skip',pri:true,fn:()=>{this.skip=true}},{icon:'lib',label:'Plans',fn:()=>UI.library('p')},{icon:'more',label:'More',fn:()=>UI.more()}]);
  const tap=()=>{if(this.phase==='demo')this.skip=true};Board.wrap.addEventListener('pointerdown',tap);
  for(let j=0;j<B;j++){let lead={piece:'k',color:it.s};const mine=it.ghost.map((u,i)=>[u,i]).filter(x=>Math.min(B-1,Math.floor(x[1]*B/Math.max(N,B)))===j);
   if(mine.length){const p=virt[mine[0][0].slice(0,2)]||G.get(mine[0][0].slice(0,2));if(p)lead={piece:p.type,color:p.color}}
   coach(`The plan · ${j+1} of ${B}`,it.beats[j],lead);
   for(const [u] of mine){const from=u.slice(0,2),to=u.slice(2,4),p=virt[from]||G.get(from);if(!p)continue;virt[to]=p;arr.push({from,to,kind:'b',w:11,o:.8});Board.arrows(arr);Board.ghost(p.color+p.type.toUpperCase(),from,to);SFX.whoosh();hap(15);await this.nap(850);if(t!==RUN||this.skip)break}
   if(this.skip)break;await this.nap(1200);if(t!==RUN||this.skip)break}
  Board.wrap.removeEventListener('pointerdown',tap);this.acts();Board.clearGhosts();Board.arrows([])},
 want(){const it=this.it,w=strip(it.line?it.line[this.i]:it.accept[0]);return G.moves({verbose:true}).find(x=>strip(x.san)===w)},
 move(mv){const it=this.it,fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;day().moves++;
  if(it.line){const want=it.line[this.i];if(!(strip(m.san)===strip(want)||(want.includes('#')&&m.san.includes('#')))){this.wrong(false);return}
   day().good++;saveST();this.i++;Board.arrows([]);Board.show(m);told(fen,m,prev);if(this.i>=it.line.length||G.game_over()){this.finish('fb-solved');return}
   Board.locked=true;const t=RUN;later(()=>{if(t!==RUN)return;const f2=G.fen(),r=G.move(it.line[this.i]);this.i++;if(r){Board.show(r);told(f2,r,m,{brief:true,queue:true})}if(this.i>=it.line.length||G.game_over())this.finish('fb-solved');else Board.locked=false},1000)}
  else if(it.accept.map(strip).includes(strip(m.san))){day().good++;saveST();Board.show(m);told(fen,m,prev);this.finish('fb-plan')}
  else this.wrong(true)},
 wrong(plan){G.undo();const w=this.want();Board.render();SFX.bad();hap([30,40,30]);this.errs++;saveST();
  coach(plan?'A different idea':'Not that one',this.errs>=2&&w?`Hint: look at the ${NAME[w.piece]} on ${w.from}.`:(plan?'That is not the plan. Think about the story and try again.':'Try again. Look at checks and captures first.'),{piece:'k',color:this.it.s});Voice.say([plan&&this.errs===1?'fb-notplan':'fb-try']);if(this.errs>=2)wiggleHint(w,this.errs>=3)},
 hint(){if(this.phase!=='play'||Board.locked)return;const w=this.want();if(!w)return;this.errs=Math.max(this.errs,1);Voice.say(['fb-hint']);wiggleHint(w,this.hinted===this.i);this.hinted=this.i},
 finish(k){const it=this.it;Board.locked=true;this.phase='done';markDone('p',this.id,!this.errs);hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst(it.line?'SOLVED!':'THE PLAN!',null,'green');Voice.say([k],true)},700);
  coach(it.line?'Solved':'That is the plan',(it.beats?it.beats.join(' '):it.idea)+' Tap Next.',{piece:'k',color:it.s});this.acts(true)}
};

// ---- endgames: you play, the engine defends ----
const GOAL={mate:'Checkmate the king.',promote:'Get a pawn safely to the far side.',strip:'Win the last enemy piece.'};
Modes.ending={tab:'end',
 h:{canPick:(s,p)=>p.color===G.turn()&&p.color===Modes.ending.it.s,move:mv=>Modes.ending.move(mv)},
 async enter(a,t){const it=this.it=DATA.endings.items[a.id];this.id=a.id;const gr=DATA.endings.groups.find(g=>g.id===it.g);this.phase='intro';
  G=new Chess(it.fen);Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(50);setHead(it.t,gr.title);this.acts();coach(it.t,it.idea,{piece:'k',color:it.s});
  let pick='try';if(!a.quiet){pick=await Story.open({kicker:"The King's Walk · "+gr.title,title:it.t,plot:it.plot,say:'e-'+a.id,mn:'e-'+a.id,scene:it.g==='queens'?'queens-e':it.g,btns:[['watch','Watch'],['try','My turn']],fx:true,auto:true},t);if(pick==null)return}
  if(pick==='watch'){await this.demo(t);if(t!==RUN)return}
  this.practice(t)},
 acts(done){setActs([{icon:'undo',label:'Undo',fn:()=>this.undo()},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'lib',label:'Endings',fn:()=>UI.library('e')},done?{icon:'next',label:'Next',pri:true,fn:()=>go('ending',{id:nextId('e',this.id)})}:{icon:'restart',label:'Restart',fn:()=>go('ending',{id:this.id,quiet:true})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 async demo(t){const it=this.it;this.phase='watch';coach('Watch first','The engine shows how the first moves go.',{piece:'k',color:it.s});Voice.say(['fb-watch']);
  const r=await Engine.run(it.fen,{ms:1500,depth:24,group:'end',pri:2,fb:true,wait:9000});if(t!==RUN)return;let prev=null;
  if(r&&r[0]&&r[0].fb){coach('Engine still loading','Try it yourself first. The engine will show the way once it is ready.',{piece:'k',color:it.s});await sleep(2200);return}
  for(const u of (r&&r[0]?r[0].pv.slice(0,8):[])){const fen=G.fen(),m=G.move(mvU(u));if(!m)break;Board.show(m,{ms:380});const d=await told(fen,m,prev,{talk:true});await sleep(Math.max(1150,d*1000+380));if(t!==RUN)return;prev=m;if(G.game_over())break}
  await sleep(700)},
 practice(t){const it=this.it;this.phase='play';G.load(it.fen);Board.last=null;Board.arrows([]);Board.render();this.n=0;this.slips=0;this.base=null;this.hinted=null;
  coach('Your turn',`You are ${sideName(it.s)}. ${it.goal==='win'?GOAL[it.how]:'Hold the draw.'} ${it.idea}`,{piece:'k',color:it.s});Voice.say(['fb-your']);
  if(G.turn()!==it.s)this.reply(t,null);else{Board.locked=false;this.prep(t)}},
 async prep(t){const fen=G.fen(),r=await Engine.run(fen,{ms:450,depth:18,group:'end',pri:1});if(t!==RUN||fen!==G.fen()||!r||!r[0])return;this.base={fen,cp:cpOf(r[0]),uci:r[0].uci};const p=wpct(r[0]);evalBar(G.turn()==='w'?p:100-p)},
 bare(){const g=A.grid(G),s=this.it.s;return !Object.values(g).some(p=>p.color!==s&&p.type!=='k')&&Object.values(g).some(p=>p.color===s&&'qr'.includes(p.type))},
 async move(mv){const it=this.it,t=RUN,fen=G.fen(),prev=lastMove(),known=this.base&&this.base.fen===fen,before=known?this.base.cp:null,isBest=known&&this.base.uci===mv.from+mv.to+(mv.promotion||''),m=G.move(mv);if(!m)return;day().moves++;Board.arrows([]);Board.show(m);told(fen,m,prev);Board.locked=true;
  if(G.in_checkmate()){day().good++;this.win(false);return}
  if(G.game_over()){if(it.goal==='draw')this.win(true);else this.slip(G.in_stalemate()?'Stalemate! The king has no move and is not in check, so it is only a draw.':'That is only a draw now.',m,t);return}
  if(it.goal==='win'&&it.how!=='mate'&&this.bare()){day().good++;this.win(false);return}
  this.reply(t,m,before,isBest)},
 async reply(t,m,before,isBest){const it=this.it;Board.locked=true;const fen=G.fen(),r=await Engine.run(fen,{ms:650,depth:20,group:'end',pri:3,fb:true});if(t!==RUN||fen!==G.fen())return;let l=r&&r[0];if(!l){Board.locked=false;return}
  if(m){let mine=-cpOf(l),bad;
   // a slip is only called when a second, longer look agrees; the engine's own first choice is never called a slip
   if(it.goal==='win')bad=it.how==='mate'?(!!G.get(l.uci.slice(2,4))&&mine<150):(mine<150&&(before==null||before>=300));else bad=mine<=-350&&(before==null||before-mine>=250);
   if(bad&&(isBest||l.fb))bad=false;
   if(bad){const r2=await Engine.run(fen,{ms:1300,depth:26,group:'end',pri:3});if(t!==RUN||fen!==G.fen())return;if(r2&&r2[0]){l=r2[0];mine=-cpOf(l);bad=it.goal==='win'?mine<150:mine<=-350}}
   if(bad){this.slip(it.goal==='win'?(it.how==='mate'?'That loses a piece, and the checkmate with it.':'After that move the win is gone.'):'After that move the game is lost.',m,t);return}
   if(it.goal==='win'&&it.how==='promote'&&m.promotion&&mine>=400){day().good++;this.win(false);return}
   Cool.good();day().good++;this.n++;saveST();if(it.goal==='draw'&&this.n>=(it.n||8)){this.win(true);return}
   await sleep(380);if(t!==RUN)return}
  const rm=G.move(mvU(l.uci));if(!rm){Board.locked=false;return}Board.show(rm);told(fen,rm,m,{brief:true,queue:true});
  if(G.in_checkmate()){this.lose('Checkmate. Start again and try a different way.');return}
  if(G.game_over()){if(it.goal==='draw')this.win(true);else this.lose('It ended in a draw. Start again.');return}
  if(it.goal==='win'&&!Object.values(A.grid(G)).some(p=>p.color===it.s&&p.type!=='k')){this.lose('Your last piece is gone. Start again.');return}
  Board.locked=false;this.prep(t)},
 async slip(msg,m,t){const it=this.it;this.slips++;Cool.slip();SFX.bad();hap([30,40,30]);Board.burst('SLIP!',m.to,'red');coach('That lets it slip',msg+' Taking it back. Try another move.',{piece:'k',color:it.s});Voice.say([it.goal==='win'?'fb-slip':'fb-try'],true);await sleep(1700);if(t!==RUN)return;G.undo();Board.last=lastMove();Board.render();Board.locked=false;this.prep(t)},
 win(held){const it=this.it;Board.locked=true;this.phase='done';markDone('e',this.id,!this.slips);hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst(held?'HELD!':'WON!',null,'green');Voice.say([held?'fb-held':'fb-won'],true)},700);coach(held?'You held the draw':'You won it',it.idea+' Tap Next.',{piece:'k',color:it.s});this.acts(true)},
 lose(msg){Board.locked=true;this.phase='lost';SFX.bad();coach('Not this time',msg,{piece:'k',color:this.it.s})},
 undo(){if(this.phase!=='play'||Board.locked)return;const h=G.history().length;if(h<2)return;G.undo();G.undo();Board.last=lastMove();Board.render();SFX.tick();this.prep(RUN)},
 async hint(){if(this.phase!=='play'||Board.locked)return;if(!this.base||this.base.fen!==G.fen())await this.prep(RUN);const b=this.base;if(!b||b.fen!==G.fen()){toast('Still thinking…');return}this.slips=Math.max(this.slips,1);Voice.say(['fb-hint']);wiggleHint(mvU(b.uci),this.hinted===b.fen);this.hinted=b.fen}
};

// ---- play the computer or a friend ----
const LEVELS=[['New player',0,1,.35],['Beginner',0,2,.15],['Casual',3,4,0],['Club',6,6,0],['Strong club',9,8,0],['Expert',13,10,0],['Master',17,13,0],['Full engine',20,0,0]];
const CLOCKS=[[0,'No clock'],[5,'5 minutes'],[10,'10 minutes'],[15,'15 min + 10 s']];
let clockT=0;
const fmtT=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+pad2(s%60)};
Modes.play={tab:'play',cfg:Object.assign({vs:'cpu',level:1,colour:'w',clock:0},LS.get('play',{})),on:false,
 h:{canPick:(s,p)=>{const P=Modes.play;return P.on&&p.color===G.turn()&&(P.cfg.vs==='friend'||p.color===P.me)},move:mv=>Modes.play.move(mv)},
 enter(a,t){const c=this.cfg,sv=a.resume?LS.get('game',null):null;G=new Chess();this.lcp=null;this.reg=a.reg?REG.find(x=>x.k===a.reg)||null:null;
  if(sv){G.load_pgn(sv.pgn);this.me=sv.me;c.vs=sv.vs;c.level=sv.level;this.time=sv.time;this.inc=sv.inc||0;this.reg=REG.find(x=>x.k===sv.reg)||null}
  else{if(a.fen)G.load(a.fen);this.me=c.vs==='friend'?'w':(a.fen?G.turn():(c.colour==='r'?(Math.random()<.5?'w':'b'):c.colour));this.time=c.clock?[c.clock*60,c.clock*60]:null;this.inc=c.clock===15?10:0;LS.set('play',c)}
  Board.game=G;Board.setFlip(this.me==='b');Board.last=lastMove();Board.render();this.on=true;evalBar(null);
  const R=c.vs==='cpu'?this.reg:null;setHead('The Table',R?`${R.n} · about ${R.elo}`:c.vs==='cpu'?`Level ${c.level+1} · ${LEVELS[c.level][0]}`:'Two players');this.acts();this.clock();
  if(R)coach(R.n,`“${R.q}” You are ${sideName(this.me)}.`,{piece:R.pc,color:this.me==='w'?'b':'w'});else coach('Game on',c.vs==='cpu'?`You are ${sideName(this.me)}. Good luck.`:'White moves first. Pass the screen after each move.',{piece:'k',color:this.me});Voice.say([G.turn()==='w'?'fb-wmove':'fb-bmove']);
  if(!this.end()&&c.vs==='cpu'&&G.turn()!==this.me)this.cpu(t)},
 leave(){clearInterval(clockT);$('#clocks').classList.remove('on');$('#bsub').hidden=false;this.save()},
 save(){if(this.on&&G.history().length)LS.set('game',{pgn:G.pgn(),me:this.me,vs:this.cfg.vs,level:this.cfg.level,time:this.time,inc:this.inc,reg:this.reg?this.reg.k:null});else if(!this.on)LS.set('game',null)},
 acts(){setActs([{icon:'plus',label:'New',fn:()=>UI.newGame()},{icon:'undo',label:'Undo',fn:()=>this.undo()},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'chart',label:'Review',pri:!this.on,fn:()=>UI.review(G.pgn(),this.cfg.vs==='cpu'?this.me:null)},{icon:'more',label:'More',fn:()=>UI.more()}])},
 clock(){clearInterval(clockT);const box=$('#clocks');if(!this.time){box.classList.remove('on');$('#bsub').hidden=false;return}box.classList.add('on');$('#bsub').hidden=true;let last=Date.now();
  const draw=()=>{const top=this.me==='w'?1:0;$('#ck0').textContent=fmtT(this.time[top]);$('#ck1').textContent=fmtT(this.time[1-top]);const tw=G.turn()==='w'?0:1;$('#ck0').classList.toggle('act',this.on&&tw===top);$('#ck1').classList.toggle('act',this.on&&tw!==top)};draw();
  clockT=setInterval(()=>{const now=Date.now(),dt=(now-last)/1000;last=now;if(!this.on||!G.history().length||Cool.on)return;const i=G.turn()==='w'?0:1;this.time[i]-=dt;if(this.time[i]<=0){this.time[i]=0;draw();this.finish(`${sideName(i?'w':'b')} wins on time.`,i?'fb-wwin':'fb-bwin');return}draw()},250)},
 move(mv){const fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;Board.arrows([]);Board.show(m);this.after(fen,m,prev,true)},
 after(fen,m,prev,mine){if(this.time&&this.inc)this.time[m.color==='w'?0:1]+=this.inc;told(fen,m,prev,{brief:mine,queue:!mine});if(XR)xray();this.save();if(this.end())return;if(this.cfg.vs==='cpu'&&G.turn()!==this.me)this.cpu(RUN)},
 async cpu(t){Board.locked=true;const L=LEVELS[this.cfg.level],fen=G.fen();await sleep(420);if(t!==RUN||fen!==G.fen())return;let u=null;
  if(this.reg){u=await Regulars.pick(fen,this.reg);if(t!==RUN||fen!==G.fen())return}
  else if(Math.random()<L[3]){const ms=G.moves({verbose:true});u=uci(ms[Math.floor(Math.random()*ms.length)])}
  else{const r=await Engine.run(fen,{skill:L[1],depth:L[2]||0,ms:L[2]?1500:1200,group:'play',pri:3,fb:true});if(t!==RUN||fen!==G.fen())return;u=r&&r[0]&&r[0].uci;
   // a big swing in the computer's favour right after your move is a slip; two in a row offer a Cool Head pause
   const cp=r&&r[0]&&!r[0].fb?cpOf(r[0]):null;if(cp!=null&&this.lcp!=null){if(cp-this.lcp>=250&&this.lcp<600)Cool.slip();else Cool.good()}this.lcp=cp}
  Board.locked=false;if(!u)return;const prev=lastMove(),m=G.move(mvU(u));if(!m)return;Board.show(m);this.after(fen,m,prev,false)},
 end(){let msg=null,key=null;if(G.in_checkmate()){const w=G.turn()==='b';msg=sideName(w?'w':'b')+' wins by checkmate.';key=w?'fb-wwin':'fb-bwin'}else if(G.in_stalemate()){msg='Stalemate. The game is a draw.';key='fb-stale'}else if(G.in_draw()||G.in_threefold_repetition()){msg='The game is a draw.';key='fb-draw'}
  if(!msg)return false;this.finish(msg,key);return true},
 finish(msg,key){this.on=false;Board.locked=true;clearInterval(clockT);if(this.reg){const w=/White wins/.test(msg)?'w':/Black wins/.test(msg)?'b':null,rg=ST.reg=ST.reg||{},r=rg[this.reg.k]||(rg[this.reg.k]={w:0,l:0,d:0});if(!w)r.d++;else if(w===this.me)r.w++;else r.l++}ST.last={pgn:G.pgn(),me:this.cfg.vs==='cpu'?this.me:null,d:today()};saveST();LS.set('game',null);later(()=>{SFX.win();Voice.say([key],true)},800);coach('Game over',msg+' Tap Review to see where it turned.',{piece:'k',color:this.me});this.acts()},
 undo(){if(!this.on||Board.locked)return;const n=this.cfg.vs==='cpu'?2:1;if(G.history().length<n)return;for(let i=0;i<n;i++)G.undo();Board.last=lastMove();Board.render();SFX.tick();this.save()},
 async hint(){if(!this.on||Board.locked)return;const fen=G.fen(),r=await Engine.run(fen,{ms:600,depth:16,group:'play',pri:2});if(fen!==G.fen()||!r||!r[0])return;Voice.say(['fb-hint']);wiggleHint(mvU(r[0].uci),true)}
};

// ---- puzzles made from your own mistakes ----
Modes.puzzle={tab:'play',
 h:{canPick:(s,p)=>p.color===G.turn(),move:mv=>Modes.puzzle.move(mv)},
 enter(a,t){use('puzzles');const list=ST.puzzles;this.k=((a.k||0)%list.length+list.length)%list.length;const p=this.p=list[this.k];G=new Chess(p.fen);Board.game=G;Board.setFlip(G.turn()==='b');Board.last=null;Board.render();this.errs=0;this.solved=false;setHead('Your puzzles',`${this.k+1} of ${list.length}`);evalBar(null);
  setActs([{icon:'prev',label:'Back',fn:()=>go('puzzle',{k:this.k-1})},{icon:'bulb',label:'Hint',fn:()=>{Voice.say(['fb-hint']);wiggleHint(mvU(p.best),this.errs>1);this.errs++}},{icon:'next',label:'Next',fn:()=>go('puzzle',{k:this.k+1})},{icon:'more',label:'More',fn:()=>UI.more()}]);
  coach('From your own game',`${sideName(G.turn())} to move. You played ${p.played} here. Find the better move.`,{piece:'k',color:G.turn()});Voice.say([G.turn()==='w'?'fb-wmove':'fb-bmove'])},
 async move(mv){const p=this.p,t=RUN,fen=G.fen(),m=G.move(mv);if(!m)return;Board.show(m);let ok=uci(m)===p.best;
  if(!ok){Board.locked=true;const r=await Engine.run(G.fen(),{ms:500,depth:14,group:'play',pri:3,fb:true,wait:5000});if(t!==RUN)return;Board.locked=false;ok=!!(r&&r[0])&&!r[0].fb&&-cpOf(r[0])>=p.cp-40}
  if(ok){Board.locked=true;p.ok=(p.ok||0)+1;saveST();SFX.win();Board.burst('SOLVED!',null,'green');Voice.say(['fb-solved'],true);coach('Solved',`${m.san} is the move. Tap Next.`,{piece:m.piece,color:m.color})}
  else{await sleep(500);if(t!==RUN)return;G.undo();Board.last=null;Board.render();SFX.bad();this.errs++;Cool.slip(.5);coach('Not that one','There is something better. Try again.',{piece:'k',color:G.turn()});Voice.say(['fb-better']);if(this.errs>=2)wiggleHint(mvU(p.best),this.errs>=3)}}
};

// ---- set up any position (also where a photo lands) ----
Modes.setup={tab:'open',
 h:{tap:s=>{Modes.setup.put(s);return true}},
 enter(a,t){const fen=a.fen||G.fen();G=new Chess();if(a.empty)G.clear();else if(!G.load(fen))G.clear();this.turn=a.turn||'w';this.tool='wP';Board.game=G;Board.setFlip(false);Board.last=null;Board.render();Board.locked=true;setHead('Set up a position','');evalBar(null);
  $('#coach').hidden=true;const pal=$('#pal');pal.hidden=false;this.pal();
  pal.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='turn')this.turn=this.turn==='w'?'b':'w';else this.tool=b.dataset.t;this.pal()};
  setActs([{icon:'x',label:'Clear',fn:()=>{G.clear();Board.render()}},{icon:'restart',label:'Start',fn:()=>{G.reset();Board.render()}},{icon:'camera',label:'Photo',fn:()=>Vision.snap()},{icon:'flip',label:'Flip',fn:()=>Board.setFlip(!Board.flip)},{icon:'check',label:'Done',pri:true,fn:()=>this.done()}])},
 pal(){const row=c=>['K','Q','R','B','N','P'].map(t=>`<button type="button" data-t="${c+t}" aria-pressed="${this.tool===c+t}" aria-label="${sideName(c)} ${NAME[t.toLowerCase()]}"><span class="pc on ${c+t}"></span></button>`).join('');
  $('#pal').innerHTML=row('w')+`<button type="button" data-t="x" aria-pressed="${this.tool==='x'}" aria-label="Eraser">${ic('x')}</button>`+row('b')+`<button type="button" data-t="turn" aria-label="${sideName(this.turn)} to move. Tap to change."><span class="dot ${this.turn==='b'?'bk':''}"></span></button>`},
 put(s){const t=this.tool,cur=G.get(s);G.remove(s);if(t!=='x'&&!(cur&&cur.color+cur.type.toUpperCase()===t)){if(!G.put({type:t[1].toLowerCase(),color:t[0]},s)){if(cur)G.put(cur,s);toast('Only one king for each side.')}}Board.render();SFX.tick()},
 fen(){const g=A.grid(G),at=(s,t,c)=>g[s]&&g[s].type===t&&g[s].color===c;let cast='';if(at('e1','k','w')){if(at('h1','r','w'))cast+='K';if(at('a1','r','w'))cast+='Q'}if(at('e8','k','b')){if(at('h8','r','b'))cast+='k';if(at('a8','r','b'))cast+='q'}return G.fen().split(' ')[0]+' '+this.turn+' '+(cast||'-')+' - 0 1'},
 done(){const g=A.grid(G),ks=c=>Object.values(g).filter(p=>p.type==='k'&&p.color===c).length;if(ks('w')!==1||ks('b')!==1){toast('Each side needs exactly one king.');return}
  if(Object.keys(g).some(s=>g[s].type==='p'&&(s[1]==='1'||s[1]==='8'))){toast('Pawns cannot stand on the first or last row.');return}
  const fen=this.fen();if(!new Chess().validate_fen(fen).valid){toast('That position is not legal.');return}
  const o=this.turn==='w'?'b':'w',other=new Chess(fen.replace(' '+this.turn+' ',' '+o+' '));if(other.in_check()){toast(`${sideName(o)} is in check, so ${sideName(o)} must be the one to move.`);return}
  go('explore',{fen})},
 leave(){$('#pal').hidden=true;$('#coach').hidden=false}
};

// ---- small tools that work on whatever is on the board ----
function xray(){const g=A.grid(G),map={};for(const f of FILES)for(let r=1;r<=8;r++){const s=f+r,d=A.by(g,s,'w').length-A.by(g,s,'b').length;if(d>0)map[s]=`rgba(47,191,113,${Math.min(.62,.2+.14*d)})`;else if(d<0)map[s]=`rgba(226,72,61,${Math.min(.62,.2-.14*d)})`}Board.heat(map)}
async function song(sans,fen){use('song');const t=RUN,g=new Chess();if(fen)g.load(fen);const sc=[0,2,4,5,7,9,11,12];for(const s of sans){const m=g.move(s);if(!m||t!==RUN)break;const f=196*Math.pow(2,(sc[FILES.indexOf(m.to[0])]+12*Math.floor((+m.to[1]-1)/3))/12);tone(f,.3,m.color==='w'?'triangle':'sine',.2);if(m.flags.includes('c'))tone(f/2,.3,'square',.07);const b=Board.sq[m.to];b.classList.add('sel');later(()=>b.classList.remove('sel'),240);await sleep(300)}}
const SPOKEN={knight:'N',night:'N',nite:'N',horse:'N',bishop:'B',rook:'R',brook:'R',castle:'R',queen:'Q',king:'K',pawn:''},LET={a:'a',ay:'a',hey:'a',b:'b',be:'b',bee:'b',c:'c',see:'c',sea:'c',d:'d',dee:'d',e:'e',f:'f',ef:'f',g:'g',gee:'g',h:'h',aitch:'h',age:'h'},NUM={one:1,won:1,two:2,to:2,too:2,three:3,tree:3,four:4,for:4,five:5,six:6,seven:7,eight:8,ate:8};
function parseSpoken(t){t=' '+t.toLowerCase().replace(/[^a-z0-9 ]/g,' ')+' ';const legal=G.moves({verbose:true}).filter(m=>Board.canPick(m.from));
 if(/castle|castles|castling/.test(t)&&!/[a-h] ?[1-8]/.test(t)){const long=/long|queen/.test(t);return legal.find(m=>m.flags.includes(long?'q':'k'))||null}
 const w=t.trim().split(/\s+/);let piece=null,files=[],rank=null,sq=null;
 for(const x of w){if(x in SPOKEN&&piece==null){piece=SPOKEN[x];continue}const mm=x.match(/^([a-h])([1-8])$/);if(mm){sq=x;continue}if(/^[1-8]$/.test(x)){rank=+x;continue}if(x in NUM&&files.length){rank=NUM[x];continue}if(x in LET){files.push(LET[x])}}
 if(!sq&&files.length&&rank)sq=files[files.length-1]+rank;if(!sq)return null;const from=sq&&files.length>1?files[0]:null;
 let c=legal.filter(m=>m.to===sq&&(piece==null||m.piece===(piece||'P').toLowerCase())&&(!from||m.from[0]===from)&&(!m.promotion||m.promotion==='q'));if(piece==null&&c.length>1){const p=c.filter(m=>m.piece==='p');if(p.length)c=p}
 return c.length===1?c[0]:null}
function listen(){use('mic');const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('Speaking a move is not available in this browser.');return}if(Board.locked){toast('Wait for your turn.');return}
 let r;try{r=new SR()}catch(e){toast('Speaking a move is not available in this browser.');return}r.lang='en-US';r.maxAlternatives=5;
 r.onresult=e=>{const alts=[...e.results[0]].map(a=>a.transcript);for(const a of alts){const m=parseSpoken(a);if(m){if(Board.h.move)Board.h.move({from:m.from,to:m.to,promotion:m.promotion});return}}toast(`I heard "${alts[0]}". Try "knight f3" or "e4".`,4200)};
 r.onerror=()=>toast('I could not hear a move.');try{r.start();toast('Listening. Say a move, like "knight f3".',4000)}catch(e){toast('The microphone is busy.')}}
const Tilt={on:false,fn:null,
 async toggle(){const w=$('#bw');if(this.on){this.on=false;window.removeEventListener('deviceorientation',this.fn);w.style.transform='';return false}
  if(typeof DeviceOrientationEvent==='undefined'){toast('This device has no motion sensor.');return false}
  try{if(DeviceOrientationEvent.requestPermission){const p=await DeviceOrientationEvent.requestPermission();if(p!=='granted'){toast('Motion was not allowed.');return false}}}catch(e){toast('Motion is not available here.');return false}
  let base=null;this.fn=e=>{if(e.beta==null)return;if(!base)base=[e.beta,e.gamma];const c=v=>Math.max(-11,Math.min(11,v*.55));w.style.transform=`perspective(800px) rotateX(${-c(e.beta-base[0])}deg) rotateY(${c(e.gamma-base[1])}deg)`};
  window.addEventListener('deviceorientation',this.fn);this.on=true;use('tilt');toast('Tilt the phone and the board leans with it.');return true}};

// ===== drawers, tabs, the story page, reports and the outside world =====
const RATE={beginner:'1000,1200',club:'1400,1600',strong:'1800,2000'};
const START_FEN='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const Lichess={cache:{},down:false,err:0,who:null,redir:location.origin+location.pathname,hosts:['https://explorer.lichess.org','https://explorer.lichess.ovh'],
 async connect(){const a=new Uint8Array(48);crypto.getRandomValues(a);const v=[...a].map(x=>'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[x%62]).join('');LS.set('pkce',v);const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)),ch=btoa(String.fromCharCode(...new Uint8Array(d))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  location.href=`https://lichess.org/oauth?response_type=code&client_id=great-divan&redirect_uri=${encodeURIComponent(this.redir)}&code_challenge_method=S256&code_challenge=${ch}&state=gd`},
 async finish(){const q=new URLSearchParams(location.search);if(!q.get('code')||q.get('state')!=='gd')return;try{const r=await fetch('https://lichess.org/api/token',{method:'POST',body:new URLSearchParams({grant_type:'authorization_code',code:q.get('code'),code_verifier:LS.get('pkce',''),redirect_uri:this.redir,client_id:'great-divan'})}),j=await r.json();if(j.access_token){S.ltok=j.access_token;saveS();this.down=false;this.status().then(s=>toast(s,8000))}else toast('Lichess did not finish the connection. Tap Connect again.',6000)}catch(e){toast('Lichess could not be reached. Tap Connect again.',6000)}history.replaceState(null,'',location.pathname)},
 // the numbers moved to explorer.lichess.org in 2026; the old address is only tried if the new one cannot be reached
 async get(path){let last=0;for(const h of this.hosts){try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),7000),r=await fetch(h+path,{signal:ctl.signal,headers:{Authorization:'Bearer '+S.ltok}});clearTimeout(tm);if(r.ok)return {ok:true,j:await r.json()};last=r.status;if(r.status!==404&&r.status<500)break}catch(e){}}return {ok:false,status:last}},
 q(fen,moves){return `/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=${RATE[S.hlvl]||RATE.club}&moves=${moves}&topGames=0&recentGames=0&fen=${encodeURIComponent(fen)}`},
 async explorer(fen){if(!S.ltok||this.down)return null;const k=S.hlvl+fen;if(this.cache[k])return this.cache[k];const r=await this.get(this.q(fen,12));if(r.ok){this.err=0;return this.cache[k]=r.j}
  this.err=r.status;if(r.status===401&&await this.account()===false){S.ltok=null;saveS()}this.down=true;setTimeout(()=>{this.down=false},45000);return null},
 // the account name; false when Lichess says the saved connection is not valid; null when Lichess cannot be reached
 async account(){try{const r=await fetch('https://lichess.org/api/account',{headers:{Authorization:'Bearer '+S.ltok}});if(r.status===401)return false;if(!r.ok)return null;const j=await r.json();return this.who=j.username||j.id||null}catch(e){return null}},
 async status(){if(!S.ltok)return 'Lichess is not connected on this device, so real-player numbers are off.';const a=await this.account();if(a===false){S.ltok=null;saveS();return 'Lichess no longer accepts the saved connection. Connect again to get real-player numbers.'}
  const r=await this.get(this.q(START_FEN,1));if(r.ok){this.err=0;this.down=false;const n=(r.j.white||0)+(r.j.draws||0)+(r.j.black||0);return `Lichess is connected${a?' as '+a:''}. Real-player numbers are working: ${n.toLocaleString()} games at the starting position.`}
  this.err=r.status;return `Lichess is connected${a?' as '+a:''}, but the real-player service ${r.status?'answered '+r.status:'did not answer'}. Everything else works as usual.`}
};
const Sheet={opener:null,low:false,
 init(){const sh=$('#sheet'),g=$('#sgrab');$('#sclose').onclick=()=>this.close();$('#sbg').onclick=()=>this.close();document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sh.classList.contains('on')&&!Board.pOpen)this.close()});
  let d=null;g.addEventListener('pointerdown',e=>{if(e.target.closest('button')||innerWidth>=900)return;d={y:e.clientY,id:e.pointerId,dy:0};sh.classList.add('drag')});
  window.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;d.dy=Math.max(0,e.clientY-d.y);sh.style.transform=`translateY(${d.dy}px)`},{passive:true});
  const end=e=>{if(!d||(e.pointerId!=null&&e.pointerId!==d.id))return;const dy=d.dy;d=null;sh.classList.remove('drag');sh.style.transform='';if(dy>70)this.close()};window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
  // swipe up on the coach strip opens the drawer that belongs to this screen
  let c=null;const co=$('#coach');co.addEventListener('pointerdown',e=>{c={y:e.clientY,x:e.clientX}});co.addEventListener('pointerup',e=>{if(c&&c.y-e.clientY>34&&Math.abs(e.clientX-c.x)<70)UI.drawer();c=null});co.style.touchAction='pan-x'},
 open(title,html,after,o){o=o||{};const sh=$('#sheet');this.opener=document.activeElement;this.low=!!o.low&&innerWidth<900;Reader.stop();$('#sttl').textContent=title;const b=$('#sbody');b.innerHTML=html;b.onclick=null;b.scrollTop=0;
  sh.style.maxHeight=this.low?Math.max(200,innerHeight-$('#bw').getBoundingClientRect().bottom-10)+'px':'';sh.classList.add('on');$('#sbg').classList.toggle('on',!o.low);if(after)after(b);setTimeout(()=>{if(!o.low)$('#sclose').focus()},80)},
 close(){const sh=$('#sheet');if(!sh.classList.contains('on'))return;sh.classList.remove('on');$('#sbg').classList.remove('on');Reader.stop();if(this.opener&&this.opener.focus&&document.contains(this.opener))try{this.opener.focus()}catch(e){}},
 isOpen(){return $('#sheet').classList.contains('on')}
};
const row=(icon,label,act,sub)=>`<li><button type="button" class="item" data-a="${act}">${ic(icon)}<span><b>${esc(label)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span></button></li>`;
const UI={tab:'story',rv:null,
 init(){Sheet.init();$$('.tabs button').forEach(b=>{b.onclick=()=>{ac();this.goTab(b.dataset.tab)}});$('#btnMenu').onclick=()=>this.menu();$('#btnCam').onclick=()=>{ac();Sheet.close();Vision.snap()};$('#home').onclick=()=>this.goTab('story');$('#csay').onclick=()=>{ac();if(!S.sound){toast('Sound is off. Turn it on in the menu.');return}const k=!M?null:M===Modes.lesson?'o-'+M.id:M===Modes.plan?'p-'+M.id:M===Modes.ending?'e-'+M.id:M===Modes.hub?'ui-sec-'+M.k:M===Modes.explore&&!G.history().length?'ui-map':null,m=lastMove(),busy=M&&(M.phase==='play'||M.phase==='watch'||M.phase==='demo')&&m;if(k&&!busy&&Reader.has(k)){Voice.stop();Reader.one(k)}else if(m)Voice.say(moveKeys(m));else $('#coach').classList.toggle('open')};
  $('#ctext').onclick=()=>$('#coach').classList.toggle('open');$('#seat').onclick=()=>{ac();this.goTab('open')};$('#replay').onclick=()=>{ac();Hero.play(true)};$('#goNext').onclick=()=>{ac();const d=dueList();if(d.length)go('lesson',{id:d[0],review:true});else go('lesson',{id:nextId('o')})};$('#goDue').onclick=()=>{ac();const d=dueList();if(d.length)go('lesson',{id:d[0],review:true});else toast('Nothing is due today. New lines come back in 1, 3, 7 and 30 days.',4200)};
  window.addEventListener('resize',()=>this.layout());window.addEventListener('orientationchange',()=>setTimeout(()=>this.layout(),300));this.apply();this.story();this.layout()},
 apply(){const b=document.body;b.classList.toggle('easy',!!S.easy);b.classList.toggle('big',!!S.big);b.classList.toggle('calm',!S.story);b.classList.toggle('hc',S.profile==='low');this.layout()},
 layout(){const m=$('main'),W=m.clientWidth,H=m.clientHeight,b=document.body;if(!W)return;const wide=W>=900&&H>=560,land=!wide&&W>H*1.25&&W>=520,compact=!wide&&!land&&H<500;b.classList.toggle('land',land);b.classList.toggle('compact',compact);
  let bs;if(wide)bs=Math.min(H-86,W-500,760);else if(land)bs=Math.min(H-18,W-290);else bs=Math.min(W-20,H-(compact?150:b.classList.contains('big')?236:218));bs=Math.max(compact||land?200:232,Math.floor(bs/8)*8);document.documentElement.style.setProperty('--bs',bs+'px')},
 screen(name,tab){this.tab=tab||'story';$('#scr-story').classList.toggle('on',name==='story');$('#scr-board').classList.toggle('on',name==='board');$$('.tabs button').forEach(b=>{if(b.dataset.tab===this.tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});Sheet.close();if(name==='story'){use('report');Hero.show()}else{Hero.hide();this.layout()}$('main').scrollTop=0},
 goTab(t){if(t==='story'){RUN++;Voice.stop();Reader.stop();Story.drop();if(M&&M.leave)M.leave();M=null;this.screen('story','story');this.report();return}
  if(t==='play'&&LS.get('game',null)&&!(M&&M===Modes.play)){go('play',{resume:true});return}
  if(M&&M.tab===t&&M!==Modes.hub&&this.tab===t)return;go('hub',{k:t})},
 drawer(){if(!M)return;if(M===Modes.explore)this.map();else if(M===Modes.lesson)this.library('o');else if(M===Modes.plan)this.library('p');else if(M===Modes.ending)this.library('e');else this.more()},

 // ---- the story page ----
 story(){const O=Object.keys(DATA.openings.items).length,P=Object.keys(DATA.plans.items).length,E=Object.keys(DATA.endings.items).length;
  $('#hcap').textContent=TXT['ui-hero'];$('#capSign').textContent=TXT['ui-sign'];$('#capPlaque').textContent=TXT['ui-plaque'];
  $('#books').innerHTML=[['open','o','Book one · Openings','Cannon Fever',O],['mid','m','Book two · Middlegame','The Forge',P],['end','e','Book three · Endgame',"The King's Walk",E]].map(b=>`<div class="panel book"><small>${b[2]}</small><h3>${b[3]}</h3><p data-say="ui-book-${b[1]}">${esc(TXT['ui-book-'+b[1]].replace(/^Book \w+\. [^.]+\. /,''))}</p><div class="t"><i id="bk-${b[0]}"></i></div><div class="row"><button type="button" class="btn" data-tab="${b[0]}">Open</button><span class="note" id="bn-${b[0]}"></span></div></div>`).join('');
  $('#books').onclick=e=>{const b=e.target.closest('button');if(b){ac();this.goTab(b.dataset.tab)}};
  $('#castp').textContent=TXT['ui-cast'];
  $('#cast').innerHTML=['p','n','b','r','q','k'].map(t=>{const s=TXT['ui-c-'+t],i=s.indexOf('. ');return `<div class="panel" data-say="ui-c-${t}"><svg viewBox="0 0 100 100" class="port w" aria-hidden="true"><use href="#c-${t}"/></svg><b>${esc(s.slice(0,i))}</b>${esc(s.slice(i+2))}</div>`}).join('');this.report()},
 report(){if(!DATA||!$('#nStreak'))return;const t=today();let streak=0,d=ST.days[t]&&ST.days[t].moves?t:addDays(t,-1);while(ST.days[d]&&ST.days[d].moves){streak++;d=addDays(d,-1)}
  const dy=ST.days[t]||{moves:0,good:0},due=dueList().length;$('#nStreak').textContent=streak;$('#nDue').textContent=due;$('#nAcc').textContent=dy.moves?Math.round(100*dy.good/dy.moves)+'%':'–';
  const tot={o:Object.keys(DATA.openings.items).length,p:Object.keys(DATA.plans.items).length,e:Object.keys(DATA.endings.items).length},dn={o:Object.keys(ST.done.o).length,p:Object.keys(ST.done.p).length,e:Object.keys(ST.done.e).length};
  $('#rbars').innerHTML=[['Openings','o','#8f2b25'],['Middlegame','p','#b9831f'],['Endgame','e','#1f5c44']].map(r=>`<div class="rbar"><span>${r[0]}</span><div class="t"><i style="background:${r[2]}" data-w="${Math.round(100*dn[r[1]]/tot[r[1]])}"></i></div><b>${dn[r[1]]}/${tot[r[1]]}</b></div>`).join('');
  [['open','o'],['mid','p'],['end','e']].forEach(x=>{const el=$('#bk-'+x[0]);if(el){el.dataset.w=Math.round(100*dn[x[1]]/tot[x[1]]);$('#bn-'+x[0]).textContent=`${dn[x[1]]} of ${tot[x[1]]}`}});
  requestAnimationFrame(()=>requestAnimationFrame(()=>$$('#scr-story [data-w]').forEach(i=>{i.style.width=i.dataset.w+'%'})));
  $('#goDue').hidden=!due;$('#goNext').textContent=due?`Review ${due} due line${due>1?'s':''}`:(dn.o?'Continue the story':'Start the story');this.forecast()},
 forecast(){const svg=$('#fc'),t=today(),pts=[];for(let i=13;i>=0;i--){const d=ST.days[addDays(t,-i)];if(d&&d.moves>=3)pts.push([13-i,100*d.good/d.moves])}
  const W=320,H=150,L=26,B=20,X=x=>L+(x+.5)*(W-L-4)/21,Y=y=>6+(100-y)*(H-B-6)/100;let h=`<g font-family="system-ui,sans-serif" font-size="9" fill="#140c08">`;
  for(const y of [0,50,100])h+=`<line x1="${L}" x2="${W-4}" y1="${Y(y)}" y2="${Y(y)}" stroke="#140c08" stroke-opacity=".18"/><text x="${L-4}" y="${Y(y)+3}" text-anchor="end">${y}%</text>`;
  h+=`<text x="${X(13)}" y="${H-6}" text-anchor="middle">today</text><text x="${X(20)}" y="${H-6}" text-anchor="end">+7 days</text>`;
  for(const p of pts)h+=`<rect x="${X(p[0])-4.5}" width="9" y="${Y(p[1])}" height="${Y(0)-Y(p[1])}" fill="#8f2b25" rx="2"><animate attributeName="height" from="0" to="${Y(0)-Y(p[1])}" dur=".7s" fill="freeze"/><animate attributeName="y" from="${Y(0)}" to="${Y(p[1])}" dur=".7s" fill="freeze"/></rect>`;
  let note='Play on three different days and a forecast appears here.';
  if(pts.length>=3&&!this.fcUsed){this.fcUsed=1;use('forecast')}
  if(pts.length>=3){const n=pts.length,mx=pts.reduce((a,p)=>a+p[0],0)/n,my=pts.reduce((a,p)=>a+p[1],0)/n,sxx=pts.reduce((a,p)=>a+(p[0]-mx)**2,0)||1,b=pts.reduce((a,p)=>a+(p[0]-mx)*(p[1]-my),0)/sxx,a0=my-b*mx,sd=Math.sqrt(pts.reduce((s,p)=>s+(p[1]-(a0+b*p[0]))**2,0)/Math.max(1,n-2)),f=x=>Math.max(0,Math.min(100,a0+b*x)),band=x=>sd*Math.sqrt(1+1/n+(x-mx)**2/sxx);
   let up='',dn='';for(let x=13;x<=20;x++){up+=`${X(x)},${Y(Math.min(100,f(x)+band(x)))} `;dn=`${X(x)},${Y(Math.max(0,f(x)-band(x)))} `+dn}
   h+=`<polygon points="${up}${dn}" fill="#1f5c44" fill-opacity=".22"/><line x1="${X(pts[0][0])}" y1="${Y(f(pts[0][0]))}" x2="${X(13)}" y2="${Y(f(13))}" stroke="#140c08" stroke-width="2"/><line x1="${X(13)}" y1="${Y(f(13))}" x2="${X(20)}" y2="${Y(f(20))}" stroke="#1f5c44" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="${X(20)}" cy="${Y(f(20))}" r="4" fill="#1f5c44" stroke="#140c08"/>`;
   const lo=Math.round(Math.max(0,f(20)-band(20))),hi=Math.round(Math.min(100,f(20)+band(20)));note=`Forecast: about ${Math.round(f(20))}% best moves in a week, likely between ${lo}% and ${hi}%. Bars are your last 14 days.`}
  svg.style.display=pts.length?'':'none';svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=h+'</g>';$('#fct').textContent=note},

 // ---- libraries ----
 library(k){const D=k==='o'?DATA.openings:k==='p'?DATA.plans:DATA.endings,groups=k==='o'?D.chapters:D.groups,mode={o:'lesson',p:'plan',e:'ending'}[k],sayp={o:'ch-',p:'pg-',e:'eg-'}[k],cur=M&&M.id&&D.items[M.id]?M.id:nextId(k),due=k==='o'?dueList():[];
  const item=id=>{const it=D.items[id],dn=ST.done[k][id],isDue=due.includes(id),sub=k==='o'?it.m.slice(0,5).map((s,i)=>(i%2?'':(i/2+1)+'.')+s).join(' ')+(it.m.length>5?'…':''):k==='p'?(it.line?'Find the knock-out':'Plan'):(it.goal==='win'?'Win it':'Hold the draw');
   return `<li data-t="${esc(it.t.toLowerCase())}"><button type="button" class="item" data-id="${id}"><span class="dot ${it.s==='b'?'bk':''}" title="${sideName(it.s)}"></span>${Mn.badge(k+'-'+id)}<span><b>${esc(it.t)}</b><small>${esc(sub)}</small></span><span class="st ${isDue?'due':dn?'done':''}">${isDue?'Due':dn?(k==='o'?'Learned':'Done'):'New'}</span></button></li>`};
  let h='';if(k==='o'){const ood=ORD.o()[Math.floor(Date.now()/864e5)%101];h+=`<input type="search" id="lq" placeholder="Search the 101 openings" aria-label="Search the openings"><div class="chips"><button type="button" class="chip" data-id="${ood}">Opening of the day: ${esc(D.items[ood].t)}</button>${due.length?`<button type="button" class="chip" data-id="${due[0]}" data-rev="1">${due.length} due for review</button>`:''}</div>`;
}
  {const mine=LS.get('hw',[]).filter(x=>x[0]===k&&D.items[x.slice(2)]);if(mine.length)h+=`<details class="ch" open><summary><b>Homework</b><span>${mine.length}</span></summary><div><ul class="list">${mine.map(x=>item(x.slice(2))).join('')}</ul></div></details>`}
  groups.forEach((g,gi)=>{const dn=g.items.filter(id=>ST.done[k][id]).length;h+=`<details class="ch"${g.items.includes(cur)?' open':''}><summary><b>${gi+1}. ${esc(g.title)}</b><span>${dn}/${g.items.length}</span></summary><div><svg class="scn" viewBox="0 0 240 96" aria-hidden="true"><use href="#sc-${k==='e'&&g.id==='queens'?'queens-e':g.id}"/></svg><p data-say="${sayp+g.id}">${esc(g.story)}</p><ul class="list">${g.items.map(item).join('')}</ul></div></details>`});
  Sheet.open({o:'101 openings',p:'50 plans and patterns',e:'47 endgames'}[k],h,b=>{
   b.onclick=e=>{const x=e.target.closest('[data-id]');if(!x)return;ac();Sheet.close();go(mode,{id:x.dataset.id,review:!!x.dataset.rev})};
   const q=$('#lq',b);if(q)q.oninput=()=>{const v=q.value.trim().toLowerCase();$$('details.ch',b).forEach(d=>{let any=false;$$('li',d).forEach(li=>{const ok=!v||li.dataset.t.includes(v);li.hidden=!ok;any=any||ok});d.hidden=!any;if(v)d.open=true})};
   const op=$('details[open] .item[data-id="'+cur+'"]',b);if(op)setTimeout(()=>op.scrollIntoView({block:'center'}),120)})},

 // ---- branches: best moves, the likely replies, and what real players do ----
 map(){Sheet.open('Branches','<div id="mapbody"></div>',()=>this.mapFill(),{low:true})},
 mapFill(){const el=$('#mapbody');if(!el||!Sheet.isOpen())return;const E=Modes.explore;if(M!==E){el.innerHTML='<p>Branches belong to the opening map. Tap Openings, then Free map.</p>';return}
  const side=sideName(G.turn()),bar=(u,san,p,k,sub)=>`<button type="button" class="mv" data-u="${u}"><i style="background:${KCOL[k]}" data-w="${p}"></i><b>${esc(san)}</b><small>${esc(sub||'')}</small><em>${p}%</em></button>`;
  let h=`<p class="note"><b>${esc(E.name||(E.free?'Your position':'Starting position'))}</b> · ${side} to move. Tap a move to play it.</p>`;
  if(G.game_over())h+='<p>The game is over here. Tap Back.</p>';else if(!E.top)h+='<p class="note">The engine is thinking…</p>';
  else{const g=new Chess(G.fen()),tp=E.top[0].p;h+=`<h3>Best moves for ${side}</h3>`+E.top.map(x=>{const m=g.move(mvU(x.uci));g.undo();return m?bar(x.uci,m.san,x.p,kind(x.p,tp),''):''}).join('')+`<div id="hum"></div><h3>If they answer…</h3><div id="tree"><p class="note">Looking at the replies…</p></div>`}
  el.innerHTML=h;el.onclick=e=>{const b=e.target.closest('[data-u]');if(b){ac();const us=b.dataset.u.split(',');E.play(us[0]);if(us[1])setTimeout(()=>E.play(us[1]),450)}else if(e.target.closest('[data-a="lichess"]'))Lichess.connect()};
  requestAnimationFrame(()=>$$('[data-w]',el).forEach(i=>{i.style.width=i.dataset.w+'%'}));if(E.top&&!G.game_over()){this.tree();this.humans()}},
 async tree(){const E=Modes.explore,fen=G.fen(),t=RUN,box=$('#tree');if(!box)return;const N=E.free?{}:await loadNames(),hist=G.history(),me=sideName(G.turn());let h='';
  for(const x of E.top.slice(0,3)){const g=new Chess(fen),m=g.move(mvU(x.uci));if(!m)continue;if(g.game_over()){h+=`<div class="tree"><button type="button" class="mv" data-u="${x.uci}"><b>${esc(m.san)}</b><small>ends the game</small></button></div>`;continue}
   const r=await Engine.run(g.fen(),{multipv:3,ms:380,depth:12,group:'tree',pri:0});if(t!==RUN||fen!==G.fen()||!$('#tree'))return;if(!r)continue;
   h+=`<div class="tree"><button type="button" class="mv" data-u="${x.uci}"><b>${esc(m.san)}</b><small>${esc(N[[...hist,m.san].join(' ')]||'')}</small><em>${x.p}%</em></button><div class="kids">`+r.map(l=>{const rm=g.move(mvU(l.uci));g.undo();if(!rm)return '';const p=100-wpct(l),nm=N[[...hist,m.san,rm.san].join(' ')]||'';return `<button type="button" class="mv" data-u="${x.uci},${l.uci}"><i style="background:${KCOL[kind(p,x.p)]}" data-w="${p}"></i><b>…${esc(rm.san)}</b><small>${esc(nm)}</small><em>${me} ${p}%</em></button>`}).join('')+'</div></div>';
   box.innerHTML=h;$$('[data-w]',box).forEach(i=>{i.style.width=i.dataset.w+'%'})}
  if(!h)box.innerHTML='<p class="note">No replies to show.</p>'},
 async humans(){const box=$('#hum'),fen=G.fen(),E=Modes.explore;if(!box)return;if(!S.ltok){box.innerHTML=`<p class="note">Want to see what real players choose here, and where they fall into traps?</p><button type="button" class="btn plain" data-a="lichess">Connect Lichess (free)</button>`;return}
  const lk=`<p class="note"><a href="https://lichess.org/analysis/standard/${encodeURI(fen.replace(/ /g,'_'))}#explorer" target="_blank" rel="noopener">Open this position on Lichess</a></p>`,j=await Lichess.explorer(fen);if(!$('#hum')||fen!==G.fen())return;if(!j){box.innerHTML=S.ltok?`<p class="note">Real-player numbers are not answering right now${Lichess.err?' (Lichess said '+Lichess.err+')':''}.</p>${lk}`:'<p class="note">Lichess dropped the connection.</p><button type="button" class="btn plain" data-a="lichess">Connect Lichess again</button>';return}use('odds');
  const tot=j.moves.reduce((a,m)=>a+m.white+m.draws+m.black,0);if(tot<50){box.innerHTML='<p class="note">Few real games reach this position.</p>';return}
  const side=G.turn(),ms=j.moves.filter(m=>(m.white+m.draws+m.black)/tot>=.03).slice(0,6);let h=`<h3>What ${S.hlvl} players choose</h3>`+ms.map(m=>{const g=m.white+m.draws+m.black,sh=Math.round(100*g/tot);return `<button type="button" class="mv" data-u="${m.uci}"><i style="background:${KCOL.h}" data-w="${sh}"></i><b>${esc(m.san)}</b><small>scores ${Math.round(100*((side==='w'?m.white:m.black)+m.draws/2)/g)}%</small><em>${sh}%</em></button>`}).join('');
  h+=lk;box.innerHTML=h;$$('[data-w]',box).forEach(i=>{i.style.width=i.dataset.w+'%'});
  const r=await Engine.run(fen,{multipv:ms.length,ms:600,depth:12,searchmoves:ms.map(m=>m.uci),group:'tree',pri:0});if(!r||!$('#hum')||fen!==G.fen())return;
  for(const m of ms){const l=r.find(x=>x.uci===m.uci);if(!l)continue;const g=m.white+m.draws+m.black,hs=Math.round(100*((side==='w'?m.white:m.black)+m.draws/2)/g),es=wpct(l);
   if(hs-es>=7)h+=`<div class="trap"><b>${esc(m.san)}: a trap worth knowing.</b> The engine gives it ${es}%, but real players score ${hs}% with it. Opponents often go wrong.</div>`;else if(es-hs>=10)h+=`<div class="trap"><b>${esc(m.san)}: hard to handle.</b> The engine likes it (${es}%), but real players only score ${hs}%.</div>`}
  box.innerHTML=h;$$('[data-w]',box).forEach(i=>{i.style.width=i.dataset.w+'%'})},

 // ---- more: tools for the position on the board ----
 more(){const inBoard=!!M,ex=M===Modes.explore,h=`<ul class="list">${row('star','My 🕸️','web','Save, reopen, change, share or delete your own lines')}${row('speaker','Describe the board','describe','Hear every piece, or ask a question')}${M===Modes.lesson?row('book','Table mode','table','Beside a real board: big type and voice'):''}${row('star','All add-ons','addons','Champions, Regulars, Palace, Leaks and more')}${row('lib','Lesson library','lib')}${row('flip','Flip the board','flip')}${row('eye',XR?'X-ray: on':'X-ray: who controls each square','xray','Green squares are White\'s, red are Black\'s')}${row('note','Play it as a song','song','Each move is a note. Tunes stick.')}${row('mic','Speak a move','mic','Say "knight f3"')}${row('star',Tilt.on?'Tilt: on':'Tilt the board with the phone','tilt')}${ex?'':row('map','Explore from here','explore','Every move rated by the engine')}${M===Modes.play?'':row('clock','Play the computer from here','playhere')}${row('plus','Set up a position','setup')}${row('camera','Photo of a board','photo','Turn a picture into a position')}${row('book','Share this','share','A link or code for a student')}</ul>`;
  Sheet.open('More',h,b=>{b.onclick=async e=>{const x=e.target.closest('[data-a]');if(!x)return;ac();const a=x.dataset.a,fen=G.fen();Sheet.close();
   if(a==='web'){UI.web();return}
   if(a==='describe'){Describe.open();return}if(a==='addons'){UI.addons();return}if(a==='table'){go('table',M.custom?{custom:M.custom}:{id:M.id});return}
   if(a==='lib'){this.library(M&&M.tab==='mid'?'p':M&&M.tab==='end'?'e':'o');return}
   if(a==='flip')Board.setFlip(!Board.flip);else if(a==='xray'){XR=!XR;if(XR){use('xray');xray()}else Board.heat(null)}else if(a==='song'){const h=M&&M.it&&M.it.m?M.it.m:G.history();if(!h.length)toast('Make some moves first, then play them as a song.');else song(h,M&&M.it&&M.it.m?null:(G.header().FEN||null))}
   else if(a==='mic')listen();else if(a==='tilt')Tilt.toggle();else if(a==='explore')go('explore',{fen});else if(a==='playhere'){if(new Chess(fen).game_over())toast('The game is already over here.');else{Modes.play.cfg.vs='cpu';go('play',{fen})}}
   else if(a==='setup')go('setup',{fen});else if(a==='photo')Vision.snap();else if(a==='share')this.teacher()}})},

 // ---- menu and settings ----
 menu(){const sw=(k,l)=>`<button type="button" class="sw" data-sw="${k}" aria-pressed="${!!S[k]}">${l}</button>`,PR=[['','Standard'],['focus','Short focus'],['dys','Dyslexia'],['calm','Calm'],['low','Low vision']];
  Sheet.open('Menu',`<div class="row"><button type="button" class="btn" data-a="read">${ic('speaker')}Read this screen</button><button type="button" class="btn plain" data-a="voice">Voice: ${VOX[S.voice][1]}</button></div>
  <h3>Reading</h3>${sw('easy','Easier reading')}${sw('big','Bigger text')}
  <h3>Sound and touch</h3>${sw('sound','Sound')}${sw('speak','Speak the moves')}${sw('haptic','Touch feedback')}${sw('cool','Cool Head pause')}${sw('story','Story animation and living pieces')}
  <h3>Learning profile</h3><div class="chips">${PR.map(p=>`<button type="button" class="chip" data-pr="${p[0]}" aria-pressed="${S.profile===p[0]}">${p[1]}</button>`).join('')}</div><p class="note">A profile sets the switches above in one tap. You can still change any of them.</p>
  <h3>Real players</h3><label for="hlvl">Compare with players at this level</label><select id="hlvl">${Object.keys(RATE).map(k=>`<option value="${k}"${S.hlvl===k?' selected':''}>${k[0].toUpperCase()+k.slice(1)} (${RATE[k].replace(',','–')})</option>`).join('')}</select>
  <div class="row" style="margin-top:8px"><button type="button" class="btn plain" data-a="lichess">${S.ltok?'Lichess connected · disconnect':'Connect Lichess (free)'}</button></div>
  <p class="note" id="lstat"></p>
  <h3>Tools</h3><ul class="list">${row('star','My 🕸️','web','Your own saved lines')}${row('lib','Add-ons','addons','All fifteen in one place, with how often you use them')}${row('chart','Review a game','review','Paste a game, see where it turned')}${row('star','Puzzles from my mistakes','puzzles')}${row('camera','Photo of a board','photo')}${row('plus','Set up a position','setup')}${row('book','Teacher codes and homework','teacher')}${row('check','Install as an app','install','Works offline')}${row('bulb','How it works','help')}${row('restart','Replay the opening scene','intro')}${row('lib','Credits','credits')}</ul>`,b=>{
   b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();
    if(x.dataset.sw){const k=x.dataset.sw;S[k]=!S[k];saveS();x.setAttribute('aria-pressed',!!S[k]);this.apply();if(k==='sound'&&!S.sound){Voice.stop();Reader.stop()}if(k==='story')Board.setAlive(S.story&&!!M&&M!==Modes.setup);return}
    if(x.dataset.pr!=null){const p=x.dataset.pr;use('profile');S.profile=p;if(p==='focus')Object.assign(S,{story:true,speak:true,sound:true});if(p==='dys')Object.assign(S,{easy:true,big:true,speak:true,sound:true});if(p==='calm')Object.assign(S,{story:false,haptic:false});if(p==='low')Object.assign(S,{big:true,speak:true,sound:true});if(p==='')Object.assign(S,{easy:false,big:false,story:true});saveS();this.apply();Board.setAlive(S.story&&!!M&&M!==Modes.setup);this.menu();return}
    const a=x.dataset.a;if(!a)return;
    if(a==='web'){UI.web();return}if(a==='addons'){UI.addons();return}
    if(a==='read'){Sheet.close();setTimeout(()=>Reader.from(null),150)}else if(a==='voice'){S.voice=(S.voice+1)%VOX.length;saveS();x.textContent='Voice: '+VOX[S.voice][1];Voice.warm();Voice.say(['fb-well']);if(!Reader.full[VOX[S.voice][0]])toast(`${VOX[S.voice][1]} speaks the moves. The stories are read by Heart until ${VOX[S.voice][1]}'s recordings are finished.`,6000)}
    else if(a==='lichess'){if(S.ltok){S.ltok=null;saveS();this.menu()}else Lichess.connect()}
    else if(a==='review'){this.review(ST.last?ST.last.pgn:null,ST.last?ST.last.me:null)}else if(a==='puzzles'){Sheet.close();this.puzzles()}else if(a==='photo'){Sheet.close();Vision.snap()}else if(a==='setup'){Sheet.close();go('setup',{fen:M?G.fen():null})}
    else if(a==='teacher')this.teacher();else if(a==='install')this.install();else if(a==='help')Sheet.open('How it works',`<p data-say="ui-help">${esc(TXT['ui-help'].replace(/^How it works\. /,''))}</p><p class="note">Everything you learn is saved on this device only. Nothing is sent anywhere.</p>`);
    else if(a==='intro'){Sheet.close();this.goTab('story');Hero.play(true)}else if(a==='credits')this.credits()};
   $('#hlvl',b).onchange=e=>{S.hlvl=e.target.value;saveS();Lichess.cache={}};if(S.ltok)Lichess.status().then(s=>{const el=$('#lstat',b);if(el)el.textContent=s})})},
 credits(){Sheet.open('Credits',`<p>The Great Divan is free and has no adverts or tracking.</p><ul><li>Engine: <b>Stockfish 18</b> (GPL v3), running on your device.</li><li>Rules: <b>chess.js</b> (BSD).</li><li>Pieces: the <b>cburnett</b> set by Colin M.L. Burnett (GPL v2+ / CC BY-SA 3.0).</li><li>Opening names: the <b>Lichess</b> openings list (CC0). Real-player numbers come from the Lichess database when you connect.</li><li>Voices: recorded with <b>Kokoro</b> (Apache 2.0).</li><li>Fonts: Bangers, Source Sans 3 and Lexend (Open Font License).</li><li>The board, the brass sign and the plaque are drawn from photographs taken at <b>Simpson's-in-the-Strand</b>, London, where the original board has been in use since 1826.</li></ul><p class="note">Build ${BUILD}</p>`)},
 install(){if(this.deferred){this.deferred.prompt();this.deferred=null;return}const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);Sheet.open('Install as an app',ios?'<p>On iPhone or iPad, in Safari: tap the <b>Share</b> button, then <b>Add to Home Screen</b>. It then opens full screen and works offline.</p>':'<p>In Chrome or Edge: open the browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>. It then works offline.</p>')},
 newGame(){const c=Modes.play.cfg,chip=(g,v,l)=>`<button type="button" class="chip" data-g="${g}" data-v="${v}" aria-pressed="${String(c[g])===String(v)}">${l}</button>`;
  Sheet.open('New game',`<label>Opponent</label><div class="chips">${chip('vs','cpu','Computer')}${chip('vs','friend','A friend, same screen')}</div>
  <div id="ngc"><label>Level</label><div class="chips">${LEVELS.map((l,i)=>chip('level',i,String(i+1))).join('')}</div><p class="note" id="lvn"></p><label>Your colour</label><div class="chips">${chip('colour','w','White')}${chip('colour','b','Black')}${chip('colour','r','Either')}</div></div>
  <label>Clock</label><div class="chips">${CLOCKS.map(k=>chip('clock',k[0],k[1])).join('')}</div><div class="row" style="margin-top:16px"><button type="button" class="btn" data-a="start">Start the game</button></div><p class="note" style="margin-top:12px">To play someone far away, <a href="https://lichess.org/" target="_blank" rel="noopener">Lichess</a> is free and has no adverts.</p>`,b=>{
   const upd=()=>{$('#ngc',b).hidden=c.vs!=='cpu';$('#lvn',b).textContent=`Level ${c.level+1}: ${LEVELS[c.level][0]}`;$$('[data-g]',b).forEach(x=>x.setAttribute('aria-pressed',String(c[x.dataset.g])===x.dataset.v))};upd();
   b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();if(x.dataset.g){const g=x.dataset.g;c[g]=(g==='level'||g==='clock')?+x.dataset.v:x.dataset.v;upd()}else if(x.dataset.a==='start'){Sheet.close();LS.set('game',null);Modes.play.on=false;go('play',{})}}})},
 puzzles(){if(ST.puzzles.length){let k=ST.puzzles.findIndex(p=>!p.ok);go('puzzle',{k:k<0?0:k});return}const id=ORD.p().find(i=>DATA.plans.items[i].line&&!ST.done.p[i])||'fork-trick';go('plan',{id});toast('No puzzles of your own yet. Review a game and your mistakes become puzzles. Here is a classic for now.',5200)},

 // ---- game review ----
 review(pgn,me){Sheet.open('Game review',`<p id="rvs" class="note">${pgn?'Reading the game…':'Paste a game below, or play one on the Play tab.'}</p><svg id="rvg" viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="Who was winning, move by move"></svg><div id="rvm"></div><h3>Paste a game</h3><textarea id="rvp" placeholder="Paste the moves or a PGN here" aria-label="Game moves"></textarea><div class="row" style="margin-top:8px"><button type="button" class="btn" data-a="go">Review it</button></div>`,b=>{
   b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();if(x.dataset.a==='go'){const v=$('#rvp',b).value.trim();if(v)this.runReview(v,null)}else if(x.dataset.i!=null&&this.rv){const r=this.rv,i=+x.dataset.i;Sheet.close();go('explore',{fen:r.start||undefined,moves:r.hist.slice(0,i+1).map(m=>m.san),flip:r.me==='b'});if(!r.start)Modes.explore.free=false}};
   if(pgn){if(this.rv&&this.rv.pgn===pgn&&this.rv.done)this.drawReview();else this.runReview(pgn,me)}})},
 async runReview(pgn,me){use('review');const g=new Chess();if(!g.load_pgn(pgn,{sloppy:true})||!g.history().length){$('#rvs').textContent='That game could not be read. Paste the moves like: 1. e4 e5 2. Nf3 Nc6';return}
  const hist=g.history({verbose:true}),start=g.header().FEN||null,r=new Chess();if(start)r.load(start);const fens=[r.fen()];for(const m of hist){r.move(m);fens.push(r.fen())}
  const rv=this.rv={pgn,me,hist,start,fens,W:[],best:[],marks:[],done:false},tok=this.rvt=(this.rvt||0)+1;
  for(let i=0;i<fens.length;i++){const c=new Chess(fens[i]);if(c.game_over()){rv.W.push(c.in_checkmate()?(c.turn()==='w'?0:100):50);rv.best.push(null)}
   else{const x=await Engine.run(fens[i],{ms:170,depth:12,group:'review',pri:1});if(tok!==this.rvt)return;if(!x||!x[0]){if($('#rvs'))$('#rvs').textContent='The review was stopped.';return}const p=wpct(x[0]);rv.W.push(c.turn()==='w'?p:100-p);rv.best.push({uci:x[0].uci,cp:cpOf(x[0])})}
   if($('#rvs'))$('#rvs').textContent=`Checking move ${Math.ceil(i/2)+1} of ${Math.ceil(hist.length/2)}…`;if(i%4===0)this.drawReview()}
  const acc={w:[],b:[]};let added=0;for(let i=0;i<hist.length;i++){const m=hist[i],a=m.color==='w'?rv.W[i]:100-rv.W[i],z=m.color==='w'?rv.W[i+1]:100-rv.W[i+1],drop=Math.max(0,a-z);acc[m.color].push(Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*drop)-3.1669)));rv.marks.push(drop>=30?'blun':drop>=20?'mist':drop>=10?'inacc':'');
   if(drop>=20&&rv.best[i]&&(!me||m.color===me)&&rv.best[i].uci!==uci(m)&&!ST.puzzles.some(p=>p.fen===fens[i])){ST.puzzles.unshift({fen:fens[i],best:rv.best[i].uci,cp:rv.best[i].cp,played:m.san});added++}}
  ST.puzzles=ST.puzzles.slice(0,60);saveST();const av=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;rv.sum=`Accuracy: White ${av(acc.w)}%, Black ${av(acc.b)}%. ${added?added+` mistake${added>1?'s':''} saved as puzzle${added>1?'s':''}.`:'No big mistakes to turn into puzzles.'} Tap any move to see it on the board.`;rv.done=true;this.drawReview()},
 drawReview(){const rv=this.rv,svg=$('#rvg');if(!rv||!svg)return;const n=Math.max(1,rv.fens.length-1),X=i=>300*i/n;let pts='';rv.W.forEach((w,i)=>{pts+=`${X(i).toFixed(1)},${(100-w).toFixed(1)} `});
  svg.innerHTML=`<polygon points="0,100 ${pts}${X(rv.W.length-1).toFixed(1)},100" fill="#f4ead5"/><line x1="0" x2="300" y1="50" y2="50" stroke="#e3aa3c" stroke-width=".6" vector-effect="non-scaling-stroke"/>`+rv.marks.map((k,i)=>k==='blun'||k==='mist'?`<circle cx="${X(i+1).toFixed(1)}" cy="${(100-rv.W[i+1]).toFixed(1)}" r="2.4" fill="${k==='blun'?'#e2483d':'#f0a15a'}"/>`:'').join('');
  if(rv.done){$('#rvs').textContent=rv.sum;$('#rvm').innerHTML=rv.hist.map((m,i)=>`<button type="button" data-i="${i}" class="${rv.marks[i]}">${i%2?'':(i/2+1)+'. '}${esc(m.san)}${rv.marks[i]==='blun'?'??':rv.marks[i]==='mist'?'?':rv.marks[i]==='inacc'?'?!':''}</button>`).join('')}},

 // ---- teacher codes and homework ----
 teacher(){const base=location.origin+location.pathname,kind=M&&M.id?(M===Modes.lesson?'o':M===Modes.plan?'p':M===Modes.ending?'e':null):null,cur=kind?kind+'.'+M.id:null,title=cur?M.it.t:null,link=cur?`${base}#${kind}=${M.id}`:(M?`${base}#fen=${encodeURIComponent(G.fen())}`:base),hw=LS.get('hwmake',[]),nm=x=>{const D={o:DATA.openings,p:DATA.plans,e:DATA.endings}[x[0]].items[x.slice(2)];return D?D.t:x};
  Sheet.open('Teacher codes',`<h3>Share ${cur?esc(title):M?'this position':'the site'}</h3><input type="text" readonly id="tlink" value="${esc(link)}" aria-label="Link"><div class="row" style="margin-top:8px"><button type="button" class="btn" data-a="copy" data-v="${esc(link)}">Copy the link</button></div>
  <h3>Homework list</h3><p class="note">Add lessons one at a time, then send one link. Your student sees them at the top of the library.</p>${hw.length?`<ul class="list">${hw.map((x,i)=>`<li><button type="button" class="item" data-rm="${i}"><span><b>${esc(nm(x))}</b><small>Tap to remove</small></span></button></li>`).join('')}</ul>`:''}
  <div class="row">${cur&&!hw.includes(cur)?`<button type="button" class="btn plain" data-a="add">Add "${esc(title)}"</button>`:''}${hw.length?`<button type="button" class="btn" data-a="copy" data-v="${esc(base+'#hw='+hw.join(','))}">Copy homework link</button>`:''}</div>
  <h3>Have a code?</h3><input type="text" id="tcode" placeholder="Paste the link or code" aria-label="Code or link"><div class="row" style="margin-top:8px"><button type="button" class="btn plain" data-a="open">Open it</button></div>`,b=>{b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();
   if(x.dataset.rm!=null){hw.splice(+x.dataset.rm,1);LS.set('hwmake',hw);this.teacher()}else if(x.dataset.a==='add'){hw.push(cur);LS.set('hwmake',hw);this.teacher()}
   else if(x.dataset.a==='copy'){use('teacher');const v=x.dataset.v;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('Copied.'),()=>{const i=$('#tlink');i.value=v;i.select();toast('Select and copy the link above.')})}
   else if(x.dataset.a==='open'){const v=$('#tcode',b).value.trim(),h=v.includes('#')?v.slice(v.indexOf('#')):'#'+v;if(!UI.hash(h))toast('That code was not recognised.')}}})},
 // open a link such as #o=fried-liver, #fen=…, #hw=o.italian,e.lucena
 hash(h){h=(h||'').replace(/^#/,'');if(!h)return false;const i=h.indexOf('='),k=i<0?h:h.slice(0,i),v=i<0?'':decodeURIComponent(h.slice(i+1));if(Wire.hash(k,v))return true;
  if(k==='o'&&DATA.openings.items[v]){Sheet.close();go('lesson',{id:v});return true}if(k==='p'&&DATA.plans.items[v]){Sheet.close();go('plan',{id:v});return true}if(k==='e'&&DATA.endings.items[v]){Sheet.close();go('ending',{id:v});return true}
  if(k==='fen'&&new Chess().validate_fen(v).valid){Sheet.close();go('explore',{fen:v});return true}
  if(k==='hw'){const ok=v.split(',').filter(x=>/^[ope]\.[a-z0-9-]+$/.test(x)&&{o:DATA.openings,p:DATA.plans,e:DATA.endings}[x[0]].items[x.slice(2)]);if(!ok.length)return false;LS.set('hw',ok);const f=ok[0];Sheet.close();go({o:'lesson',p:'plan',e:'ending'}[f[0]],{id:f.slice(2),quiet:true});toast(`Homework loaded: ${ok.length} lesson${ok.length>1?'s':''}. They are at the top of the library.`,5000);return true}
  if(k==='web')return Web.fromHash(h.slice(i+1));if(k==='myweb'){go('explore');UI.web();return true}if(k==='addons'){UI.addons();return true}
  if(k==='connect-lichess'){if(!S.ltok)Lichess.connect();return true}if(['open','mid','end','play'].includes(k)){this.goTab(k);return true}return false}
};

// ===== My 🕸️: your own saved lines. And the add-ons list with usage counts kept on this device =====
const use=k=>{const u=ST.use||(ST.use={}),e=u[k]||(u[k]={n:0});e.n++;e.d=today();LS.set('stats2',ST)};
const fmtLine=(m,max)=>m.slice(0,max||999).map((s,i)=>(i%2?'':(i/2+1)+'.')+s).join(' ')+(m.length>(max||999)?' …':'');
const Web={list:LS.get('web',[]),cur:null,
 store(){LS.set('web',this.list)},
 now(){return {moves:G.history(),fen0:(M&&M!==Modes.hub&&M!==Modes.setup&&G.header().FEN)||null}},
 guess(){const E=Modes.explore;return (M===E&&E.name)||(M&&M.it&&M.it.t)||'My line '+(this.list.length+1)},
 get(id){return this.list.find(x=>x.id===id)},
 add(name){const n=this.now();if(!n.moves.length&&!n.fen0)return null;const e={id:Date.now().toString(36)+Math.floor(Math.random()*36).toString(36),name:(name||this.guess()).slice(0,40),moves:n.moves,fen0:n.fen0,s:Board.flip?'b':'w',made:today(),upd:today()};this.list.unshift(e);this.cur=e.id;this.store();use('web');return e},
 update(id){const e=this.get(id),n=this.now();if(!e)return;e.moves=n.moves;e.fen0=n.fen0;e.s=Board.flip?'b':'w';e.upd=today();this.store()},
 del(id){this.list=this.list.filter(x=>x.id!==id);if(this.cur===id)this.cur=null;this.store()},
 open(e,upTo){Sheet.close();go('explore',{fen:e.fen0||undefined,moves:upTo!=null?e.moves.slice(0,upTo):e.moves,flip:e.s==='b'});if(e.id)this.cur=e.id},
 link(e){return location.origin+location.pathname+'#web='+encodeURIComponent(e.name.replace(/~/g,'-'))+'~'+e.moves.map(encodeURIComponent).join('_')+(e.fen0?'~'+encodeURIComponent(e.fen0):'')},
 share(e){const url=this.link(e),text=e.name+': '+fmtLine(e.moves);use('share');
  if(navigator.share)navigator.share({title:e.name,text,url}).catch(()=>{});
  else (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>toast('Link copied. Paste it into a message.'),()=>Sheet.open('Share this line',`<p class="note">Copy this link and send it:</p><input type="text" readonly value="${esc(url)}" aria-label="Link" onfocus="this.select()">`))},
 // a shared link: show the line on the map and offer to keep it
 fromHash(v){const p=v.split('~');if(p.length<2)return false;const name=decodeURIComponent(p[0]).slice(0,40),moves=p[1]?p[1].split('_').map(decodeURIComponent):[],fen0=p[2]?decodeURIComponent(p[2]):null,g=new Chess();
  if(fen0&&(!g.validate_fen(fen0).valid||!g.load(fen0)))return false;for(const m of moves)if(!g.move(m))return false;if(!moves.length&&!fen0)return false;
  this.cur=null;Sheet.close();go('explore',{fen:fen0||undefined,moves});UI.web(name);toast('A shared line. Tap "Save to My 🕸️" to keep it.',5000);return true},
 // every saved line joined where they share moves, drawn as threads
 svg(){const root={k:{}};let n=0;for(const e of this.list){if(e.fen0||!e.moves.length)continue;n++;let t=root;e.moves.forEach((m,i)=>{t=t.k[m]||(t.k[m]={k:{},san:m,ply:i+1,path:e.moves.slice(0,i+1)})});(t.ends||(t.ends=[])).push(e.name)}
  if(!n)return '';let rows=0,maxd=0;const nodes=[],links=[],DX=46,DY=34,walk=(t,d)=>{const ks=Object.values(t.k);if(ks.length){ks.forEach(c=>walk(c,d+1));t.y=(ks[0].y+ks[ks.length-1].y)/2}else t.y=rows++;t.x=d;if(d>maxd)maxd=d;if(t.san)nodes.push(t);ks.forEach(c=>links.push([t,c]))};walk(root,0);
  const X=d=>26+d*DX,Y=y=>20+y*DY,W=X(maxd)+190,H=Y(rows-1)+22;let h=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Your saved lines drawn as a web">`;
  for(const [a,b] of links){const x1=X(a.x)+(a.san?19:8),x2=X(b.x)-19;h+=`<path d="M${x1} ${Y(a.y)}C${x1+12} ${Y(a.y)} ${x2-12} ${Y(b.y)} ${x2} ${Y(b.y)}" fill="none" stroke="#8d7a66" stroke-width="2"/>`}
  h+=`<text x="${X(0)-12}" y="${Y(root.y)+7}" font-size="20" text-anchor="middle">🕸️</text>`;
  for(const t of nodes){const w=t.ply%2===1;h+=`<g class="wn" data-p="${esc(t.path.map(encodeURIComponent).join('_'))}" tabindex="0" role="button" aria-label="Go to ${esc(fmtLine(t.path))}"><rect x="${X(t.x)-19}" y="${Y(t.y)-11}" width="38" height="22" rx="8" fill="${w?'#fffaf0':'#2b2622'}" stroke="#140c08" stroke-width="2"/><text x="${X(t.x)}" y="${Y(t.y)+4}" font-size="11" font-weight="700" text-anchor="middle" fill="${w?'#140c08':'#f4ead5'}" font-family="system-ui,sans-serif">${esc(t.san)}</text></g>`;
   if(t.ends)h+=`<text x="${X(t.x)+25}" y="${Y(t.y)+(Object.keys(t.k).length?-14:4)}" font-size="11.500" font-weight="700" fill="#8f2b25" font-family="system-ui,sans-serif">${esc(t.ends.join(', ').slice(0,26))}</text>`}
  return h+'</svg>'}
};
UI.web=function(prefill){const n=Web.now(),has=n.moves.length>0||!!n.fen0,cur=Web.cur&&Web.get(Web.cur);
 let h=`<p class="note" data-say="ui-web">${esc(TXT["ui-web"].replace(/^My web\. /,""))}</p>`;
 if(has)h+=`<div class="wsave"><label for="wname">Save the moves on the board</label><p class="note">${esc(fmtLine(n.moves,8))||'A set-up position'} · ${n.moves.length} move${n.moves.length===1?'':'s'}</p><input type="text" id="wname" maxlength="40" value="${esc(prefill||(cur?cur.name:Web.guess()))}" aria-label="Name for this line"><div class="row" style="margin-top:8px"><button type="button" class="btn" data-a="save">${cur?'Save as new':'Save to My 🕸️'}</button>${cur?`<button type="button" class="btn plain" data-a="update">Update “${esc(cur.name)}”</button>`:''}</div></div>`;
 else h+=`<p class="trap">No moves on the board yet. Open the map, play some moves for both sides, then come back here to save them.</p><div class="row"><button type="button" class="btn" data-a="map">Open the map</button></div>`;
 if(Web.list.length){const tr=Web.svg();if(tr)h+=`<h3>The web</h3><p class="note">Your lines, joined where they share moves. Tap any move to go there.</p><div class="webv">${tr}</div>`;
  h+=`<h3>Saved lines (${Web.list.length})</h3><ul class="list">`+Web.list.map(e=>`<li class="wl" data-id="${e.id}"><div class="wl1"><b>${esc(e.name)}</b><small>${esc(fmtLine(e.moves,10))||'Set-up position'} · ${e.moves.length} move${e.moves.length===1?'':'s'} · ${e.upd}</small></div><div class="wl2"><button type="button" class="chip" data-a="open">Open</button>${e.fen0||e.moves.length<2?'':'<button type="button" class="chip" data-a="drill">Practise</button>'}<button type="button" class="chip" data-a="rename">Rename</button><button type="button" class="chip" data-a="share">Share</button><button type="button" class="chip" data-a="del">Delete</button></div></li>`).join('')+'</ul>'}
 else h+=`<p class="note">Nothing saved yet.</p>`;
 Sheet.open('My 🕸️',h,b=>{let arm=null;
  b.onkeydown=e=>{if(e.key==='Enter'&&e.target.id==='wname'){e.preventDefault();$('[data-a="save"]',b).click()}else if(e.key==='Enter'&&e.target.classList.contains('wren')){e.preventDefault();e.target.nextElementSibling.click()}else if((e.key==='Enter'||e.key===' ')&&e.target.closest('.wn')){e.preventDefault();e.target.closest('.wn').dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
  b.onclick=ev=>{const wn=ev.target.closest('.wn');if(wn){ac();Web.cur=null;Sheet.close();go('explore',{moves:wn.dataset.p.split('_').map(decodeURIComponent)});return}
   const x=ev.target.closest('button');if(!x)return;ac();const a=x.dataset.a,li=x.closest('.wl'),e=li&&Web.get(li.dataset.id);
   if(a==='map'){Sheet.close();go('explore')}
   else if(a==='save'){const s=Web.add($('#wname',b).value.trim());if(s){toast('Saved to My 🕸️.');UI.web()}}
   else if(a==='update'&&cur){Web.update(cur.id);toast(`“${cur.name}” now holds the moves on the board.`);UI.web()}
   else if(!e)return;
   else if(a==='open'){Web.open(e);toast(`“${e.name}” is on the board. Back steps through it.`,3500)}
   else if(a==='drill'){Sheet.close();go('lesson',{custom:e})}
   else if(a==='share')Web.share(e);
   else if(a==='rename'){$('.wl1',li).innerHTML=`<input type="text" class="wren" maxlength="40" value="${esc(e.name)}" aria-label="New name"><button type="button" class="chip" data-a="rename-ok">OK</button>`;const i=$('.wren',li);i.focus();i.select()}
   else if(a==='rename-ok'){const v=$('.wren',li).value.trim();if(v){e.name=v.slice(0,40);e.upd=today();Web.store()}UI.web()}
   else if(a==='del'){if(arm===e.id){Web.del(e.id);toast('Deleted.');UI.web()}else{arm=e.id;x.textContent='Tap again to delete';x.setAttribute('aria-pressed','true');setTimeout(()=>{if(arm===e.id){arm=null;if(x.isConnected){x.textContent='Delete';x.removeAttribute('aria-pressed')}}},3500)}}}})};

// ---- the fifteen add-ons in one list: where each one lives, and how often this device has used it
const ADDONS=[
 ['odds','Real-player odds and traps','Openings › Free map › Branches','Needs Lichess connected',()=>{go('explore');UI.map()}],
 ['report','Daily report bars','Story page, "Today at the table"','',()=>UI.goTab('story')],
 ['forecast','Accuracy forecast','Story page, under the bars','Appears after three days of play',()=>UI.goTab('story')],
 ['song','Opening songs','Any board › More › Play it as a song','',()=>UI.more()],
 ['buzz','Touch feel','Automatic when you pick up a piece','Switch: Menu › Touch feedback',null],
 ['mic','Speak a move','Any board › More › Speak a move','',()=>listen()],
 ['tilt','Tilt the board','Any board › More › Tilt','',()=>UI.more()],
 ['profile','Learning profiles','Menu › Learning profile','',()=>UI.menu()],
 ['story','Story chapters','Every lesson, and each library drawer','',()=>UI.library('o')],
 ['review','Game review','Play › Review, or Menu › Review a game','',()=>UI.review(ST.last?ST.last.pgn:null,ST.last?ST.last.me:null)],
 ['puzzles','Puzzles from your mistakes','Play › Puzzles, or Menu','Filled by Game review',()=>UI.puzzles()],
 ['xray','X-ray','Any board › More › X-ray','',()=>UI.more()],
 ['photo','Set up or photograph a position','📸 in the top bar, and Photo on the map','',()=>Vision.snap()],
 ['teacher','Teacher codes and homework','Any board › More › Share this, or Menu','',()=>UI.teacher()],
 ['offline','Offline app','Menu › Install as an app','',()=>UI.install()]
];
UI.addons=function(){const u=ST.use||{},inst=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
 const li=ADDONS.map((a,i)=>{const c=u[a[0]],st=a[0]==='buzz'?(S.haptic?'On':'Off'):a[0]==='offline'?(inst?'Installed on this device':'Not installed on this device'):c?`Used ${c.n} time${c.n===1?'':'s'}, last ${c.d}`:'Not used yet on this device';
  return `<li><button type="button" class="item" data-i="${i}"${a[4]?'':' disabled'}><span><b>${i+1}. ${esc(a[1])}</b><small>${esc(a[2])}${a[3]?' · '+esc(a[3]):''}</small><small class="ust">${esc(st)}</small></span></button></li>`}).join('');
 const w=u.web,extra=`<li><button type="button" class="item" data-x="web"><span><b>My 🕸️</b><small>On the map toolbar, and any board › More</small><small class="ust">${Web.list.length} line${Web.list.length===1?'':'s'} saved${w?`, last ${w.d}`:''}</small></span></button></li>`;
 Sheet.open('Add-ons',`<p class="note">Every add-on in one place. Tap one to go to it. The counts are kept on this device only; nothing is sent anywhere.</p><div id="lst" class="trap" hidden></div><ul class="list">${li}${extra}</ul>`,b=>{
  b.onclick=e=>{const x=e.target.closest('button');if(!x)return;ac();if(x.dataset.x==='web'){UI.web();return}const a=ADDONS[+x.dataset.i];if(a&&a[4]){Sheet.close();a[4]()}};
  Lichess.status().then(s=>{const el=$('#lst',b);if(el&&s){el.hidden=false;el.textContent=s}})})};

// ===== memory pictures: one far-fetched cartoon and one vivid sentence per lesson, tied to its NAME =====
// The sentence turns the name into a picture, and the picture does the key move. Strange on purpose: strange sticks.
const PPX=`<svg id="ppx" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="pp-cannon" viewBox="0 0 100 100"><g stroke="#140c08" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M20 54 78 26l9 19-56 26z" fill="#4a5160"/><path d="M74 24l14 24" fill="none" stroke-width="7"/><circle cx="40" cy="74" r="18" fill="#9a6a34"/><circle cx="40" cy="74" r="5" fill="#140c08"/><path d="M40 56v36M22 74h36" fill="none" stroke-width="3"/><path d="M90 20l8-8M92 30l8-1M84 14l2-10" fill="none" stroke="#f2b830"/></g></symbol>
<symbol id="pp-guillotine" viewBox="0 0 100 100"><g stroke="#140c08" stroke-width="4" stroke-linejoin="round"><rect x="20" y="8" width="9" height="84" fill="#9a6a34"/><rect x="71" y="8" width="9" height="84" fill="#9a6a34"/><rect x="13" y="3" width="74" height="10" fill="#7a4f24"/><path class="pp-blade" d="M29 20h42v14L29 50z" fill="#cfd6df"/><rect x="9" y="88" width="82" height="9" fill="#7a4f24"/><path d="M29 72h42v16H29z" fill="#b98a4e"/><circle cx="50" cy="80" r="6" fill="#1b110b"/></g></symbol>
<symbol id="pp-bagpipes" viewBox="0 0 100 100"><g stroke="#140c08" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M32 46 24 8M46 42V4M60 46l8-38" fill="none" stroke-width="7"/><path d="M68 72l18 22" fill="none" stroke-width="7"/><path d="M22 54 8 42" fill="none" stroke-width="6"/><ellipse cx="46" cy="62" rx="30" ry="22" fill="#c9503f"/><path d="M22 56h48M26 70h40M38 42v40M54 42v40" fill="none" stroke="#1f5c44" stroke-width="3"/></g></symbol>
<symbol id="pp-spring" viewBox="0 0 100 100"><g stroke="#140c08" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M30 82 70 72 30 60 70 48 30 36 70 26" stroke-width="10"/><path d="M30 82 70 72 30 60 70 48 30 36 70 26" stroke="#aab3c0" stroke-width="5"/><path d="M22 90h56M24 18h52" stroke-width="8"/></g></symbol>
<symbol id="pp-windmill" viewBox="0 0 100 100"><g stroke="#140c08" stroke-width="4" stroke-linejoin="round"><path d="M36 96 44 44h12l8 52z" fill="#e9d8b4"/><rect x="45" y="72" width="10" height="24" fill="#7a4f24"/><g class="pp-sails"><path d="M50 40 45 4h13zM50 40l36-5v13zM50 40l5 36H42zM50 40l-36 5V32z" fill="#c9503f"/></g><circle cx="50" cy="40" r="5" fill="#140c08"/></g></symbol>
<symbol id="pp-ladder" viewBox="0 0 100 100"><g stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M30 96 40 4M70 96 60 4" stroke="#140c08" stroke-width="10"/><path d="M33 80h34M35 62h30M36.5 44h27M38 26h24M39.5 10h21" stroke="#140c08" stroke-width="8"/><path d="M30 96 40 4M70 96 60 4" stroke="#b98a4e" stroke-width="4"/><path d="M33 80h34M35 62h30M36.5 44h27M38 26h24M39.5 10h21" stroke="#e0b36e" stroke-width="3"/></g></symbol>
<symbol id="pp-doll" viewBox="0 0 100 100"><g stroke="#140c08" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M50 5c-14 0-23 10-23 22 0 8 3 13 7 17-10 8-17 20-17 33 0 14 12 19 33 19s33-5 33-19c0-13-7-25-17-33 4-4 7-9 7-17C73 15 64 5 50 5z" fill="#c9503f"/><circle cx="50" cy="28" r="14" fill="#f0c8a0"/><path d="M38 22q12-12 24 0" fill="#3b2a20"/><circle cx="45" cy="29" r="2" fill="#140c08" stroke="none"/><circle cx="55" cy="29" r="2" fill="#140c08" stroke="none"/><path d="M45 35q5 4 10 0" fill="none" stroke-width="3"/><ellipse cx="50" cy="70" rx="17" ry="19" fill="#f4ead5"/><circle cx="50" cy="70" r="6" fill="#f2b830"/><path d="M50 58v-1M50 82v1M38 70h-1M62 70h1" stroke="#1f5c44" stroke-width="6"/></g></symbol>
<symbol id="pp-rope" viewBox="0 0 100 100"><g stroke-linejoin="round" stroke-linecap="round" fill="none"><ellipse cx="56" cy="34" rx="32" ry="22" stroke="#140c08" stroke-width="12"/><path d="M30 48C18 62 40 70 26 84 20 90 12 92 6 94" stroke="#140c08" stroke-width="12"/><ellipse cx="56" cy="34" rx="32" ry="22" stroke="#d9a860" stroke-width="6"/><path d="M30 48C18 62 40 70 26 84 20 90 12 92 6 94" stroke="#d9a860" stroke-width="6"/><circle cx="30" cy="48" r="7" fill="#b98a4e" stroke="#140c08" stroke-width="4"/></g></symbol>
<symbol id="pp-beaver" viewBox="0 0 100 100"><g stroke="#140c08" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M70 70c14-2 26 4 26 14s-14 12-30 8z" fill="#5a4636"/><path d="M76 76l12 12M84 74l8 10M72 84l8 8" fill="none" stroke-width="2.5"/><ellipse cx="48" cy="68" rx="28" ry="26" fill="#8a5a32"/><ellipse cx="48" cy="74" rx="15" ry="16" fill="#c79a66"/><circle cx="24" cy="22" r="7" fill="#8a5a32"/><circle cx="60" cy="18" r="7" fill="#8a5a32"/><ellipse cx="42" cy="34" rx="24" ry="21" fill="#8a5a32"/><circle cx="33" cy="30" r="3" fill="#140c08" stroke="none"/><circle cx="51" cy="28" r="3" fill="#140c08" stroke="none"/><ellipse cx="42" cy="38" rx="6" ry="4" fill="#140c08"/><path d="M36 44h12v12H36z" fill="#fff"/><path d="M42 44v12" fill="none" stroke-width="2.5"/></g></symbol>
</defs></svg>`;
const Mn={
 item(key){if(!DATA||!key)return null;const k=key[0],id=key.slice(2);return (k==='o'?DATA.openings.items:k==='p'?DATA.plans.items:DATA.endings.items)[id]||null},
 get(key){const it=this.item(key);return it&&it.mn||null},
 prop(tok,cls,style){return tok[0]===':'?`<svg class="mp ${cls}" style="${style}" viewBox="0 0 100 100" aria-hidden="true"><use href="#pp-${tok.slice(1)}"/></svg>`:`<span class="mp ${cls}" style="${style}" aria-hidden="true">${tok}</span>`},
 // the first prop is the star of the picture, the second stands to its right, a third floats top left; the pieces stand in front
 html(key,o){const m=this.get(key);if(!m)return '';o=o||{};const P=m.p||[],A=m.a||[],slots=[[P.length>1?36:50,52,1],[76,44,.74],[15,26,.5]];let h='',n=0;for(const c of key)n=(n*31+c.charCodeAt(0))%997;
  P.forEach((t,i)=>{const s=slots[i]||slots[2];h+=this.prop(t,i?'mn-b'+i:'mn-'+(m.n||'drop'),`left:${s[0]}%;top:${s[1]}%;--z:${s[2]}`)});
  A.forEach((a,i)=>{h+=`<svg class="mact ${a[0]}" style="left:${A.length>1?(i?90:10):(P.length>1?57:16)}%" viewBox="0 0 100 100" aria-hidden="true"><use href="#c-${a[1].toLowerCase()}"/></svg>`});
  return `<div class="mn bg${n%5}${o.cls?' '+o.cls:''}" role="img" aria-label="Memory picture. ${esc(m.l)}"><i class="mray"></i>${h}</div>`},
 // a small round badge (the star prop only) for lists and cards
 badge(key){const m=this.get(key);if(!m||!m.p||!m.p.length)return '';const t=m.p[0];return `<span class="mbadge" aria-hidden="true">${t[0]===':'?`<svg viewBox="0 0 100 100"><use href="#pp-${t.slice(1)}"/></svg>`:t}</span>`},
 init(){if(!$('#ppx'))document.body.insertAdjacentHTML('beforeend',PPX)}
};

// ===== ten add-ons (18 Dec 2026): Cool Head, Describe the Board, Table Mode, Champions' Table, Pocket Cards =====
// (Blindfold Ladder, Memory Palace, My Leaks, The Regulars and A Friend at the Table are in 04e)

// ---- Cool Head: after two slips in a row, thirty seconds of slow breathing with a long out-breath
const Cool={n:0,on:false,tm:[],last:0,
 slip(w){if(S.cool===false)return;this.n+=w||1;if(this.n<2)return;this.n=0;if(Date.now()-this.last<6e5)return;later(()=>{if(M&&!Sheet.isOpen()&&!Story.fin)this.open(true)},1300)},
 good(){this.n=0},
 stop(){this.tm.forEach(clearTimeout);this.tm=[];this.on=false},
 open(auto){use('cool');this.stop();this.on=true;this.last=Date.now();const P=[['In',4,'Breathe in'],['Hold',2,'Hold'],['Out',6,'Breathe out, slowly']];
  Sheet.open('Cool Head',`<p class="note">${auto?'<b>Two slips in a row.</b> ':''}Thirty seconds, then back to the board. Follow the ring.</p>
<div class="cool"><div class="cring" id="cring"><b id="cnum">4</b></div><div class="cword" id="cword" aria-live="polite">Breathe in</div><div class="cpace">${P.map((p,i)=>`<span id="cp${i}">${p[0]} · ${p[1]}</span>`).join('')}</div></div>
<p class="note"><b>How do you feel now?</b></p><div class="chips" id="cfeel">${['Calm','Tense','Annoyed'].map(f=>`<button type="button" class="chip" data-f="${f}" aria-pressed="false">${f}</button>`).join('')}</div>
<div class="row"><button type="button" class="btn plain" data-x="1">Skip</button><button type="button" class="btn" data-x="1">Back to the board</button></div>`,b=>{
   let cyc=0;const step=i=>{if(!this.on)return;const p=P[i],ring=$('#cring',b);if(!ring)return;$('#cword',b).textContent=p[2];P.forEach((_,j)=>$('#cp'+j,b).classList.toggle('on',j===i));ring.style.setProperty('--d',p[1]+'s');ring.className='cring '+['in','hold','out'][i];
     tone([330,392,262][i],i===1?.3:1.1,'sine',.06);hap(12);let n=p[1];$('#cnum',b).textContent=n;
     const tick=()=>{if(!this.on||!document.contains(ring))return;n--;if(n>0){$('#cnum',b).textContent=n;this.tm.push(setTimeout(tick,1000))}else{const ni=(i+1)%3;if(ni===0&&++cyc>=2){this.on=false;ring.className='cring';$('#cword',b).textContent='Good. Back to the board when you are ready.';$('#cnum',b).textContent='✓';return}step(ni)}};this.tm.push(setTimeout(tick,1000))};
   step(0);
   b.onclick=e=>{const f=e.target.closest('[data-f]'),x=e.target.closest('[data-x]');if(f){$$('#cfeel .chip',b).forEach(c=>c.setAttribute('aria-pressed',String(c===f)));(ST.cool=ST.cool||[]).push([today(),f.dataset.f]);if(ST.cool.length>60)ST.cool.shift();saveST()}if(x)Sheet.close()}})}
};

// ---- Describe the Board: the whole position read aloud, piece by piece, and three questions
const Describe={
 side(){return M===Modes.play&&Modes.play.cfg.vs==='cpu'?Modes.play.me:(M&&M.it&&M.it.s)||G.turn()},
 all(who){const keys=[],txt=[],me=this.side();
  for(const c of ['w','b']){if(who==='mine'&&c!==me)continue;const parts=[];keys.push(c==='w'?'white':'black','_');
   for(const t of 'kqrbnp'){const sq=[];for(const f of FILES)for(let r=1;r<=8;r++){const p=G.get(f+r);if(p&&p.color===c&&p.type===t)sq.push(f+r)}if(!sq.length)continue;keys.push('pc-'+t.toUpperCase());sq.forEach(s=>keys.push('sq-'+s));keys.push('_');parts.push(NAME[t]+(sq.length>1?'s ':' ')+sq.join(', '))}
   txt.push(`<b>${sideName(c)}:</b> ${parts.join(', ')}.`)}
  const V={p:1,n:3,b:3,r:5,q:9,k:0};let d=0;for(const f of FILES)for(let r=1;r<=8;r++){const p=G.get(f+r);if(p)d+=(p.color==='w'?1:-1)*V[p.type]}
  keys.push(G.turn()==='w'?'fb-wmove':'fb-bmove');txt.push(`${sideName(G.turn())} to move. ${d?`${sideName(d>0?'w':'b')} is ahead by ${Math.abs(d)}.`:'Material is level.'}`);return {keys,html:txt.join('<br>')}},
 // every piece of mine that is attacked and either undefended or attacked by something cheaper
 threats(){const g=A.grid(G),me=this.side(),op=me==='w'?'b':'w',V={p:1,n:3,b:3,r:5,q:9,k:99},keys=[],txt=[];
  for(const s in g){const p=g[s];if(p.color!==me||p.type==='k')continue;const at=A.by(g,s,op);if(!at.length)continue;const df=A.by(g,s,me),low=at.slice().sort((a,b)=>V[g[a].type]-V[g[b].type])[0];
   if(df.length&&V[g[low].type]>=V[p.type])continue;keys.push('pc-'+g[low].type.toUpperCase(),'sq-'+low,'x-attacks','pc-'+p.type.toUpperCase(),'sq-'+s,'_');txt.push(`The ${NAME[g[low].type]} on ${low} attacks your ${NAME[p.type]} on ${s}${df.length?'':', and nothing defends it'}.`)}
  if(G.in_check())txt.unshift('Your king is in check.');return {keys,html:txt.length?txt.join('<br>'):'Nothing of yours is hanging.'}},
 ask(q){const g=A.grid(G),me=this.side();
  if(q==='queen'){const s=Object.keys(g).find(x=>g[x].color===me&&g[x].type==='q');return s?{keys:['pc-Q','on','sq-'+s],html:`Your queen is on <b>${s}</b>.`}:{keys:[],html:'You have no queen on the board.'}}
  if(q==='changed'){const m=lastMove();return m?{keys:moveKeys(m),html:`The last move was <b>${moveWords(m)}</b>.`}:{keys:[],html:'No move has been played yet.'}}
  const m=lastMove(),s=q||(m&&m.to)||'e4',p=g[s],keys=[],t=[];for(const c of ['w','b'])for(const a of A.by(g,s,c)){keys.push('pc-'+g[a].type.toUpperCase(),'sq-'+a,'_');t.push(`${sideName(c)}'s ${NAME[g[a].type]} on ${a}`)}
  return {keys,html:`<b>${s}</b>${p?` holds ${sideName(p.color)}'s ${NAME[p.type]}`:' is empty'}. ${t.length?'It is attacked by '+t.join(', ')+'.':'Nothing attacks it.'}`}},
 say(r){$('#dtxt').innerHTML=r.html;announce($('#dtxt').textContent);if(r.keys.length)Voice.say(r.keys)},
 open(){use('describe');if(!M){toast('Open a board first.');return}const m=lastMove(),sq=(m&&m.to)||'e4';
  Sheet.open('Describe the Board',`<div class="chips" id="dwho"><button type="button" class="chip" data-w="all" aria-pressed="true">Whole board</button><button type="button" class="chip" data-w="mine" aria-pressed="false">My pieces</button><button type="button" class="chip" data-w="thr" aria-pressed="false">Threats</button></div>
<p class="dtxt" id="dtxt" aria-live="polite"></p><div class="row"><button type="button" class="btn" data-q="again">${ic('speaker')} Read it again</button></div>
<h3>Or ask</h3><ul class="list"><li><button type="button" class="item" data-q="queen"><span><b>Where is my queen?</b></span></button></li><li><button type="button" class="item" data-q="sq"><span><b>What attacks ${sq}?</b><small>The square of the last move</small></span></button></li><li><button type="button" class="item" data-q="changed"><span><b>What changed since my move?</b></span></button></li></ul>
<p class="note">Works with VoiceOver. To make a move by voice, use More › Speak a move.</p>`,b=>{
   let who='all';const read=()=>this.say(who==='thr'?this.threats():this.all(who));read();
   b.onclick=e=>{const w=e.target.closest('[data-w]'),q=e.target.closest('[data-q]');if(w){who=w.dataset.w;$$('#dwho .chip',b).forEach(c=>c.setAttribute('aria-pressed',String(c===w)));read()}else if(q){const k=q.dataset.q;if(k==='again')read();else this.say(this.ask(k==='sq'?sq:k))}}},{low:true})}
};

// ---- Table Mode: the phone lies beside a real board; each move in huge type and by voice; say next, back or again
Modes.table={tab:'open',h:{canPick:()=>false},rec:null,lock:null,
 enter(a,t){use('table');const cu=a.custom||null,it=this.it=cu?{t:cu.name,s:cu.s||'w',m:cu.moves}:DATA.openings.items[a.id];this.id=cu?null:a.id;this.cu=cu;this.i=0;
  G=new Chess();Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(null);setHead(it.t,'Table mode');$('#big').hidden=false;$('#coach').hidden=true;this.acts();this.draw(false);
  try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{this.lock=l}).catch(()=>{})}catch(e){}},
 leave(){$('#big').hidden=true;$('#coach').hidden=false;this.hear(false);try{if(this.lock)this.lock.release()}catch(e){}this.lock=null},
 acts(){setActs([{icon:'prev',label:'Back',fn:()=>this.step(-1)},{icon:'restart',label:'Again',fn:()=>this.draw(true)},{icon:'next',label:'Next',pri:true,fn:()=>this.step(1)},{icon:'mic',label:this.rec?'Listening':'Listen',on:!!this.rec,fn:()=>this.hear(!this.rec)},{icon:'x',label:'Done',fn:()=>this.cu?go('lesson',{custom:this.cu}):go('lesson',{id:this.id,quiet:true})}])},
 step(d){const n=this.it.m.length;if(d>0&&this.i>=n){toast('That is the whole line. Tap Done to play it from memory.');return}this.i=Math.max(0,Math.min(n,this.i+d));this.draw(true)},
 draw(speak){const it=this.it,n=it.m.length;G.reset();let prev=null,m=null,fen=G.fen();for(let k=0;k<this.i;k++){prev=m;fen=G.fen();m=G.move(it.m[k]);if(!m)break}Board.last=m;Board.render();
  const ex=m?explain(fen,m,prev):null,who=m?sideName(m.color):sideName(it.s),dots=Array.from({length:n},(_,k)=>`<i${k<this.i?' class="on"':''}></i>`).join('');
  $('#big').innerHTML=m?`<small>${esc(it.t)} · move ${Math.ceil(this.i/2)} · ${who}</small><b>${esc(moveWords(m))}</b><span>${esc(ex.text||'')}</span><div class="bdots" role="img" aria-label="Move ${this.i} of ${n}">${dots}</div>`
   :`<small>${esc(it.t)}</small><b>Set up the board</b><span>All the pieces on their starting squares. Then tap Next, or say &ldquo;next&rdquo;.</span><div class="bdots">${dots}</div>`;
  if(speak&&m){Voice.say([...moveKeys(m),'_',...ex.keys]);announce(moveWords(m)+'. '+(ex.text||''))}},
 hear(on){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(this.rec){const r=this.rec;this.rec=null;try{r.onend=null;r.stop()}catch(e){}}
  if(on){if(!SR){toast('Listening is not available in this browser. Use the buttons.');return}const r=new SR();r.continuous=true;r.interimResults=false;r.lang='en-US';
   r.onresult=e=>{const s=e.results[e.results.length-1][0].transcript.toLowerCase();if(/\b(next|forward|go on|continue)\b/.test(s))this.step(1);else if(/\b(back|previous|undo)\b/.test(s))this.step(-1);else if(/\b(again|repeat|what)\b/.test(s))this.draw(true)};
   r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){this.rec=null;toast('The microphone is not allowed. Use the buttons.');if(M===this)this.acts()}};r.onend=()=>{if(this.rec===r)try{r.start()}catch(e){}};
   try{r.start();this.rec=r;toast('Listening. Say "next", "back" or "again".',3500)}catch(e){toast('The microphone is busy.')}}
  if(M===this)this.acts()}
};

// ---- The Champions' Table: guess the move in famous games of the masters
const GAMES=[
 {id:'immortal',t:'The Immortal Game',w:'Adolf Anderssen',b:'Lionel Kieseritzky',y:'London, 1851',s:'w',from:16,m:'e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#',n:{34:'Both rooks are left to be taken.',42:'The queen goes too. Three small pieces are enough.'}},
 {id:'opera',t:'The Opera Game',w:'Paul Morphy',b:'Duke Karl and Count Isouard',y:'Paris, 1858',s:'w',from:10,m:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',n:{18:'A knight for two pawns, to keep the king in the middle.',30:'The queen is given up so the rook can mate.'}},
 {id:'evergreen',t:'The Evergreen Game',w:'Adolf Anderssen',b:'Jean Dufresne',y:'Berlin, 1852',s:'w',from:14,m:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#',n:{36:'A quiet rook move with mate hanging over his own king.',40:'The queen is thrown in to pull the king out.'}},
 {id:'hastings',t:'The Hastings Rook',w:'Wilhelm Steinitz',b:'Curt von Bardeleben',y:'Hastings, 1895',s:'w',from:20,m:'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 d5 exd5 Nxd5 O-O Be6 Bg5 Be7 Bxd5 Bxd5 Nxd5 Qxd5 Bxe7 Nxe7 Re1 f6 Qe2 Qd7 Rac1 c6 d5 cxd5 Nd4 Kf7 Ne6 Rhc8 Qg4 g6 Ng5+ Ke8 Rxe7+ Kf8 Rf7+ Kg8 Rg7+ Kh8 Rxh7+',n:{32:'A pawn is given to clear d4 for the knight.',42:'The rook cannot be taken by king or queen, and it keeps checking.'}}
];
Modes.guess={tab:'play',
 h:{canPick:(s,p)=>Modes.guess.phase==='play'&&p.color===Modes.guess.g.s&&p.color===G.turn(),move:mv=>Modes.guess.move(mv)},
 async enter(a,t){use('champ');const g=this.g=GAMES.find(x=>x.id===a.id)||GAMES[0];this.ms=g.m.split(' ');this.i=0;this.hit=0;this.tot=0;this.phase='intro';
  G=new Chess();Board.game=G;Board.setFlip(g.s==='b');Board.last=null;Board.render();Board.locked=true;evalBar(null);setHead(g.t,g.y);this.acts();coach(g.t,`${g.w} against ${g.b}. ${g.y}.`,{piece:'k',color:g.s});
  const pick=await Story.open({kicker:"The Champions' Table",title:g.t,plot:`${g.w} against ${g.b}. ${g.y}. The opening moves play themselves. Then you sit in ${g.s==='w'?g.w.split(' ').pop():g.b.split(' ').pop()}'s chair: guess each of his moves.`,scene:'mates',btns:[['go','Take his chair'],['list','Other games']],fx:true},t);if(pick==null)return;if(pick==='list'){UI.champ();return}
  for(;this.i<g.from;this.i++){const m=G.move(this.ms[this.i]);if(!m)break;Board.show(m,{ms:200});await sleep(330);if(t!==RUN)return}this.turn(t)},
 acts(done){setActs([{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'eye',label:'Show move',fn:()=>this.reveal()},{icon:'lib',label:'Games',fn:()=>UI.champ()},done?{icon:'next',label:'Next game',pri:true,fn:()=>{const k=(GAMES.indexOf(this.g)+1)%GAMES.length;go('guess',{id:GAMES[k].id})}}:{icon:'restart',label:'Restart',fn:()=>go('guess',{id:this.g.id})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 want(){const w=strip(this.ms[this.i]||'');return G.moves({verbose:true}).find(x=>strip(x.san)===w)},
 score(){return `${this.hit} of ${this.tot} matched`},
 turn(t){const g=this.g;if(this.i>=this.ms.length||G.game_over()){this.finish();return}
  if((G.turn()===g.s)){this.phase='play';Board.locked=false;setHead(g.t,this.score());coach('Your guess',`Move ${Math.floor(this.i/2)+1}. What did ${(g.s==='w'?g.w:g.b).split(' ').pop()} play?${g.n&&g.n[this.i]?' Clue: '+g.n[this.i]:''}`,{piece:'k',color:g.s});return}
  this.phase='wait';Board.locked=true;later(()=>{if(t!==RUN)return;const fen=G.fen(),prev=lastMove(),m=G.move(this.ms[this.i]);this.i++;if(m){Board.show(m);told(fen,m,prev,{brief:true,queue:true})}this.turn(t)},900)},
 async move(mv){const t=RUN,w=this.want(),fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m||!w)return;day().moves++;this.tot++;this.phase='wait';Board.locked=true;
  if(uci(m)===uci(w)){this.hit++;day().good++;saveST();Board.show(m);Board.burst('MATCHED!',m.to,'green');SFX.pop();told(fen,m,prev,{brief:true});this.i++;setHead(this.g.t,this.score());await sleep(900);if(t!==RUN)return;this.turn(t);return}
  // not the master's move: is it nearly as good? (a quick engine look; skipped if the engine is not ready)
  Board.show(m);const r=await Engine.run(fen,{multipv:2,searchmoves:[uci(m),uci(w)],ms:500,depth:14,group:'play',pri:3,fb:true,wait:2500});if(t!==RUN)return;
  const mine=r&&r.find(x=>x.uci===uci(m)),his=r&&r.find(x=>x.uci===uci(w)),close=mine&&his&&!mine.fb&&cpOf(mine)>=cpOf(his)-40;if(close)this.hit+=.5;
  await sleep(500);if(t!==RUN)return;G.undo();const real=G.move(this.ms[this.i]);this.i++;Board.show(real);told(fen,real,prev,{brief:true});
  coach(close?'A good move too':'Not this time',`He played ${moveWords(real)}.${close?' Yours was about as strong: half a point.':''}`,{piece:real.piece,color:real.color});setHead(this.g.t,this.score());saveST();await sleep(1700);if(t!==RUN)return;this.turn(t)},
 hint(){if(this.phase!=='play')return;const w=this.want();if(w){Voice.say(['fb-hint']);Board.wiggle(w.from)}},
 reveal(){if(this.phase!=='play')return;const t=RUN,w=this.want();if(!w)return;this.tot++;const fen=G.fen(),prev=lastMove(),m=G.move(w);this.i++;Board.show(m);told(fen,m,prev,{brief:true});this.phase='wait';Board.locked=true;later(()=>{if(t===RUN)this.turn(t)},1300)},
 finish(){const g=this.g;this.phase='done';Board.locked=true;const pc=this.tot?Math.round(100*this.hit/this.tot):0;ST.champ=ST.champ||{};ST.champ[g.id]=Math.max(ST.champ[g.id]||0,pc);saveST();hap([40,60,40,60,140]);later(()=>{SFX.win();Board.burst(pc>=60?'MASTERLY!':'WELL PLAYED',null,'green')},600);
  coach('The game is over',`You matched ${this.hit} of ${this.tot} moves, ${pc} percent. Tap Next game, or Restart to beat your score.`,{piece:'k',color:g.s});setHead(g.t,this.score());this.acts(true)}
};
UI.champ=function(){const c=ST.champ||{};Sheet.open("The Champions' Table",`<p class="note">Sit in the master's chair and guess each move. A match scores one, a move about as strong scores a half.</p><ul class="list">${GAMES.map(g=>`<li><button type="button" class="item" data-id="${g.id}"><span><b>${esc(g.t)}</b><small>${esc(g.w)} against ${esc(g.b)} · ${esc(g.y)}</small><small class="ust">${c[g.id]!=null?'Best: '+c[g.id]+' percent':'Not played yet'}</small></span></button></li>`).join('')}</ul>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-id]');if(x){ac();Sheet.close();go('guess',{id:x.dataset.id})}}})};

// ---- Pocket Cards: print your lines as fold-over flash cards (question outside, answer inside)
const Cards={
 dia(fen,flip){const g=new Chess(fen);let h='';for(let y=0;y<8;y++)for(let x=0;x<8;x++){const fx=flip?7-x:x,ry=flip?y+1:8-y,s=FILES[fx]+ry,p=g.get(s);h+=`<rect x="${x*10}" y="${y*10}" width="10" height="10" fill="${(fx+ry)%2?'#b9814a':'#f1dcb6'}"/>`;if(p)h+=`<image href="img/p/${p.color}${p.type.toUpperCase()}.svg" x="${x*10}" y="${y*10}" width="10" height="10"/>`}
  return `<svg class="dia" viewBox="0 0 80 80" role="img" aria-label="Chess diagram"><rect width="80" height="80" fill="#f1dcb6"/>${h}<rect x=".4" y=".4" width="79.2" height="79.2" fill="none" stroke="#140c08" stroke-width=".8"/></svg>`},
 line(ms){let o='';ms.forEach((s,i)=>{o+=(i%2?'':(i/2+1)+'. ')+s+' '});return o.trim()},
 list(o){const out=[];if(o.due)dueList().forEach(id=>out.push({k:'o-'+id,it:DATA.openings.items[id]}));if(o.done)Object.keys(ST.done.o).forEach(id=>{if(DATA.openings.items[id]&&!out.some(x=>x.k==='o-'+id))out.push({k:'o-'+id,it:DATA.openings.items[id]})});
  if(o.web)Web.list.forEach(w=>out.push({k:null,it:{t:w.name,s:w.s||'w',m:w.moves,idea:'Your own line from My web.'}}));if(!out.length)['italian','fried-liver','london','sicilian','queens-gambit','french'].forEach(id=>out.push({k:'o-'+id,it:DATA.openings.items[id]}));return out.slice(0,24)},
 card(c){const it=c.it,g=new Chess();(it.m||[]).forEach(s=>g.move(s));const mn=c.k?Mn.get(c.k):null;
  return `<div class="pcard"><div class="pc-q"><small>Question</small><b>${esc(it.t)}</b>${c.k?Mn.badge(c.k):''}<span>You are ${sideName(it.s)}. Say the picture, then play the moves from memory.</span></div><div class="pc-a"><small>Answer · fold here</small>${this.dia(g.fen(),it.s==='b')}<span class="pmv">${esc(this.line(it.m||[]))}</span>${mn?`<span class="pmn">${esc(mn.l)}</span>`:`<span class="pmn">${esc(it.idea||'')}</span>`}</div></div>`},
 open(){use('cards');const o={due:true,done:false,web:true};const fill=b=>{const L=this.list(o);$('#pcn',b).textContent=`${L.length} card${L.length===1?'':'s'}, ${Math.ceil(L.length/4)} sheet${L.length>4?'s':''}`;$('#pcprev',b).innerHTML=L.slice(0,2).map(c=>this.card(c)).join('')};
  Sheet.open('Pocket Cards',`<p class="note">Fold-over flash cards: the question on the outside, the answer inside. Print, cut along the lines, fold in the middle.</p>
<div class="chips" id="pcsel"><button type="button" class="chip" data-o="due" aria-pressed="true">Due this week (${dueList().length})</button><button type="button" class="chip" data-o="done" aria-pressed="false">All I have learned (${Object.keys(ST.done.o).length})</button><button type="button" class="chip" data-o="web" aria-pressed="true">My web (${Web.list.length})</button></div>
<p class="note"><b id="pcn"></b></p><div id="pcprev" class="pcprev"></div><div class="row"><button type="button" class="btn" data-x="print">Print the cards</button></div><p class="note">On iPhone: tap Print, then pinch the preview open to save it as a PDF.</p>`,b=>{fill(b);
   b.onclick=e=>{const c=e.target.closest('[data-o]'),x=e.target.closest('[data-x]');if(c){o[c.dataset.o]=!o[c.dataset.o];c.setAttribute('aria-pressed',String(o[c.dataset.o]));fill(b)}else if(x)this.print(this.list(o))}})},
 print(L){let p=$('#print');if(!p){p=document.createElement('div');p.id='print';document.body.appendChild(p)}p.innerHTML=`<h1>The Great Divan · pocket cards</h1>${L.map(c=>this.card(c)).join('')}`;setTimeout(()=>{try{window.print()}catch(e){toast('Printing is not available here.')}},250)}
};

// ===== ten add-ons, part two: Blindfold Ladder, Memory Palace, My Leaks, The Regulars, A Friend at the Table =====

// ---- Blindfold Ladder: eight steps that hide more of the board each time
const BL={NEED:4,names:['Square colours','Knight paths','Long lines','Fading pieces','Ghost pieces','Hear it, see it','Play it half blind','Play it blind'],
 rnd:a=>a[Math.floor(Math.random()*a.length)],
 sq(){return FILES[Math.floor(Math.random()*8)]+(1+Math.floor(Math.random()*8))},
 light:s=>(FILES.indexOf(s[0])+ +s[1])%2===0,
 kn(s){const x=FILES.indexOf(s[0]),y=+s[1],o=[];[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]].forEach(v=>{const nx=x+v[0],ny=y+v[1];if(nx>=0&&nx<8&&ny>=1&&ny<=8)o.push(FILES[nx]+ny)});return o},
 lines(){const ids=Object.keys(ST.done.o).filter(i=>DATA.openings.items[i]&&DATA.openings.items[i].m.length>=8);return (ids.length>=3?ids:['italian','ruy-lopez','london','queens-gambit','sicilian','french']).map(i=>DATA.openings.items[i])}
};
Modes.blind={tab:'mid',
 h:{canPick:(s,p)=>{const B=Modes.blind;return B.q&&B.q.type==='play'&&p.color===B.q.s&&p.color===G.turn()},move:mv=>Modes.blind.move(mv),tap:s=>Modes.blind.tap(s)},
 enter(a,t){use('blind');const st=this.st=ST.blind=ST.blind||{step:1,ok:0};if(a.step){st.step=a.step;st.ok=0}Board.setAlive(false);evalBar(null);this.ask(t)},
 leave(){this.veil(0);Board.uncard();this.q=null},
 veil(n){const w=Board.wrap;w.classList.remove('gh1','gh2','gh3');if(n)w.classList.add('gh'+n)},
 head(){const st=this.st;setHead('Blindfold Ladder',`Step ${Math.min(8,st.step)} of 8 · ${st.ok} of ${BL.NEED} right`)},
 acts(btns){setActs([...(btns||[]),{icon:'restart',label:'New one',fn:()=>this.ask(RUN)},{icon:'lib',label:'Ladder',fn:()=>UI.blind()},{icon:'more',label:'More',fn:()=>UI.more()}])},
 empty(){G=new Chess('8/8/8/8/8/8/8/8 w - - 0 1');Board.game=G;Board.setFlip(false);Board.last=null;Board.arrows([]);Board.render()},
 yn(a,b){return [{icon:'check',label:a,pri:true,fn:()=>this.answer(true)},{icon:'x',label:b,fn:()=>this.answer(false)}]},
 card(big,small){Board.card(`<small>Blindfold Ladder · without looking</small><h3>${esc(big)}</h3><p class="plot">${esc(small)}</p>`)},
 async ask(t){const st=this.st,n=st.step;this.veil(0);Board.uncard();Board.locked=true;this.q=null;this.head();
  if(n>8){this.empty();coach('The ladder is climbed','All eight steps done. Tap Ladder to repeat any step.',{piece:'n'});this.acts();return}
  if(n===1){const s=BL.sq();this.empty();this.card(s,'Light square or dark square?');this.q={type:'yn',yes:BL.light(s),say:`${s} is a ${BL.light(s)?'light':'dark'} square.`};coach('Without looking',`Is ${s} a light square or a dark square?`,{piece:'n'});this.acts(this.yn('Light','Dark'));return}
  if(n===2){const a=BL.sq(),b=BL.rnd(BL.kn(a)),c=BL.rnd(BL.kn(b).filter(x=>x!==a));this.empty();this.q={type:'tap',ok:BL.kn(c).filter(x=>x!==b),say:`From ${c} a knight reaches ${BL.kn(c).join(', ')}.`};Board.locked=false;coach('Knight path',`A knight starts on ${a}, jumps to ${b}, then to ${c}. Tap any square it can jump to next.`,{piece:'n'});this.acts();return}
  if(n===3){const pc=BL.rnd(['b','r']),a=BL.sq();let b=BL.sq();while(b===a)b=BL.sq();const dx=Math.abs(FILES.indexOf(a[0])-FILES.indexOf(b[0])),dy=Math.abs(a[1]-b[1]),yes=pc==='b'?dx===dy:(dx===0||dy===0);this.empty();this.card(`${NAME[pc]} ${a} → ${b}?`,'Empty board. Can it get there in one move?');
   this.q={type:'yn',yes,say:`${yes?'Yes':'No'}: ${a} and ${b} ${yes?'are':'are not'} on the same ${pc==='b'?'diagonal':'rank or file'}.`};coach('Long lines',`Empty board. Can a ${NAME[pc]} on ${a} reach ${b} in one move?`,{piece:pc});this.acts(this.yn('Yes','No'));return}
  const it=BL.rnd(BL.lines());G=new Chess();Board.game=G;Board.setFlip(it.s==='b');Board.last=null;Board.arrows([]);Board.render();
  if(n<=6){const N=n===4?6:8,org={};this.veil(n===4?1:n===5?2:3);coach(BL.names[n-1],`${it.t}. ${n===6?'Listen to the moves and picture the board.':'Watch the moves while the pieces fade.'}`,{piece:'n'});this.acts();await sleep(900);if(t!==RUN)return;let prev=null;
   for(let i=0;i<Math.min(N,it.m.length);i++){const fen=G.fen(),m=G.move(it.m[i]);if(!m)break;org[m.to]=org[m.from]||m.from;delete org[m.from];Board.show(m,{ms:300});const d=await told(fen,m,prev,{brief:true});await sleep(Math.max(1000,d*1000+300));if(t!==RUN)return;prev=m}
   const cand=Object.keys(org).filter(s=>G.get(s)),to=BL.rnd(cand),p=G.get(to);this.q={type:'tap',ok:[to],say:`It stands on ${to}.`,show:true};Board.locked=false;Board.last=null;Board.render();
   coach('Where is it now?',`Tap the square where ${sideName(p.color)}'s ${NAME[p.type]} from ${org[to]} stands now.`,{piece:p.type,color:p.color});return}
  this.veil(n===7?2:3);this.q={type:'play',s:it.s,it,i:0,goal:Math.min(it.m.length,6),miss:0};coach(BL.names[n-1],`${it.t}. You are ${sideName(it.s)}. Play the first moves from memory${n===8?' with the pieces hidden':''}.`,{piece:'k',color:it.s});this.acts();this.auto(t)},
 auto(t){const q=this.q;if(!q||q.type!=='play')return;if(q.i>=q.goal){this.result(q.miss===0,q.miss?'You got there, with a peek.':'Played from memory.');return}if((q.i%2===0)===(q.s==='w')){Board.locked=false;return}
  Board.locked=true;later(()=>{if(t!==RUN||this.q!==q)return;const fen=G.fen(),prev=lastMove(),m=G.move(q.it.m[q.i]);q.i++;if(m){Board.show(m);told(fen,m,prev,{brief:true,queue:true})}this.auto(t)},900)},
 move(mv){const q=this.q;if(!q||q.type!=='play')return;const w=strip(q.it.m[q.i]||''),want=G.moves({verbose:true}).find(x=>strip(x.san)===w),fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;
  if(want&&uci(m)===uci(want)){q.i++;Board.show(m);told(fen,m,prev,{brief:true});this.auto(RUN)}
  else{G.undo();Board.render();SFX.bad();q.miss++;const cur=this.st.step===7?2:3;this.veil(0);coach('Not that one','Here is the board for a moment. Look, then try again.',{piece:'k',color:q.s});later(()=>{if(this.q===q)this.veil(cur)},1500)}},
 tap(s){const q=this.q;if(!q||q.type!=='tap'||Board.locked)return false;const ok=q.ok.includes(s);Board.heat({[s]:ok?'rgba(47,191,113,.6)':'rgba(220,60,50,.55)'});if(q.show){this.veil(0);if(!ok)Board.heat({[s]:'rgba(220,60,50,.55)',[q.ok[0]]:'rgba(47,191,113,.6)'})}this.result(ok,q.say);return true},
 answer(v){const q=this.q;if(!q||q.type!=='yn')return;this.result(v===q.yes,q.say)},
 result(ok,say){const st=this.st,t=RUN;this.q=null;Board.locked=true;if(ok){st.ok++;SFX.win();day().good++}else{st.ok=Math.max(0,st.ok-1);SFX.bad()}day().moves++;
  let up=false;if(st.ok>=BL.NEED){st.step++;st.ok=0;up=true}saveST();this.head();coach(ok?(up?'Step climbed!':'Right'):'Not quite',say+(up&&st.step<=8?` Next step: ${BL.names[st.step-1]}.`:''),{piece:'n'});if(up)Board.burst('UP!',null,'green');
  later(()=>{if(t!==RUN)return;Board.heat(null);this.ask(t)},ok?1500:2600)}
};
UI.blind=function(){const st=ST.blind||{step:1,ok:0};Sheet.open('Blindfold Ladder',`<p class="note">Eight steps. Each one hides a little more of the board, until you play an opening without seeing the pieces. Four right answers climb a step.</p><ul class="list">${BL.names.map((n,i)=>`<li><button type="button" class="item" data-s="${i+1}"><span><b>${i+1}. ${n}</b><small class="ust">${i+1<st.step?'Climbed':i+1===st.step?`You are here: ${st.ok} of ${BL.NEED}`:'Not reached yet, but you may try it'}</small></span></button></li>`).join('')}</ul>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-s]');if(x){ac();Sheet.close();go('blind',{step:+x.dataset.s})}}})};

// ---- Memory Palace: every chapter is a room of the Divan, every lesson a picture hanging in it
const ROOMS={first:'The Front Door',italian:'The Gun Room',spanish:'The Library',romantic:'The Card Room',sicilian:'The Back Stairs',french:'The Wine Cellar',provoke:'The Smoking Room',queens:"The Queen's Parlour",system:'The Clock Room',indian:'The Elephant Hall',flank:'The Balcony',
 structures:'The Workshop',pieces:'The Armoury',toending:'The Map Room',patterns:'The Trophy Room',mates:'The Throne Room',pawns:'The Nursery',rooks:'The Tower',queens2:'The Mirror Room',minor:'The Chapel'};
const Palace={
 floors(){return [['o','Ground floor · openings',DATA.openings.chapters,DATA.openings.items,'lesson'],['p','Upstairs · the middlegame',DATA.plans.groups,DATA.plans.items,'plan'],['e','The attic · endgames',DATA.endings.groups,DATA.endings.items,'ending']]},
 room(k,g){return ROOMS[k==='e'&&g.id==='queens'?'queens2':g.id]||g.title},
 open(){use('palace');const pal=ST.pal||{};Sheet.open('Memory Palace',`<p class="note">Every chapter is a room of the Divan, and every lesson is a picture hanging in it. Walk the rooms: see the picture, say the sentence, name the lesson.</p><div class="row"><button type="button" class="btn" data-x="walk">Walk the rooms</button></div>${pal.n?`<p class="note">Pictures named from memory: <b>${pal.ok||0} of ${pal.n}</b></p>`:''}
${this.floors().map(f=>`<h3>${f[1]}</h3><div class="prooms">${f[2].map(g=>`<button type="button" class="proom" data-k="${f[0]}" data-g="${g.id}">${Mn.badge(f[0]+'-'+g.items[0])}<b>${esc(this.room(f[0],g))}</b><small>${esc(g.title)} · ${g.items.length}</small></button>`).join('')}</div>`).join('')}`,b=>{
   b.onclick=e=>{const r=e.target.closest('.proom'),x=e.target.closest('[data-x]');if(r){ac();this.show(r.dataset.k,r.dataset.g)}else if(x){ac();this.walk()}}})},
 show(k,gid){const f=this.floors().find(x=>x[0]===k),g=f[2].find(x=>x.id===gid);Sheet.open(this.room(k,g),`<p class="note">${esc(g.title)}. Tap a picture to open its lesson.</p><div class="row"><button type="button" class="btn plain" data-x="back">All rooms</button><button type="button" class="btn" data-x="walk">Walk this room</button></div>
<div class="ppics">${g.items.map(id=>{const key=k+'-'+id,it=f[3][id];return `<button type="button" class="ppic" data-id="${id}">${Mn.html(key,{nofx:true})}<b>${esc(it.t)}</b><small>${esc(it.mn?it.mn.l:'')}</small></button>`}).join('')}</div>`,b=>{
   b.onclick=e=>{const p=e.target.closest('.ppic'),x=e.target.closest('[data-x]');if(p){ac();Sheet.close();go(f[4],{id:p.dataset.id})}else if(x){ac();if(x.dataset.x==='back')this.open();else this.walk(k,gid)}}})},
 // the walk: a picture with no name; pick the lesson it belongs to
 walk(k,gid){const fl=this.floors(),pool=[];fl.forEach(f=>f[2].forEach(g=>{if((!k||f[0]===k)&&(!gid||g.id===gid))g.items.forEach(id=>pool.push([f[0],id,f]))}));
  const pick=pool[Math.floor(Math.random()*pool.length)],f=pick[2],key=pick[0]+'-'+pick[1],it=f[3][pick[1]],all=Object.keys(f[3]).filter(i=>i!==pick[1]),opts=[pick[1]];while(opts.length<3){const c=all[Math.floor(Math.random()*all.length)];if(!opts.includes(c))opts.push(c)}opts.sort(()=>Math.random()-.5);
  Sheet.open('Walk the rooms',`<div class="pwalk">${Mn.html(key)}</div><p class="note"><b>Which lesson hangs here?</b></p><div class="pans">${opts.map(i=>`<button type="button" class="item" data-a="${i}"><span><b>${esc(f[3][i].t)}</b></span></button>`).join('')}</div><div id="pres" hidden><p class="dtxt"></p><div class="row"><button type="button" class="btn plain" data-x="play">Play it</button><button type="button" class="btn" data-x="next">Next picture</button></div></div>`,b=>{
   let done=false;b.onclick=e=>{const a=e.target.closest('[data-a]'),x=e.target.closest('[data-x]');
    if(a&&!done){done=true;const ok=a.dataset.a===pick[1],pal=ST.pal=ST.pal||{n:0,ok:0};pal.n++;if(ok)pal.ok++;saveST();if(ok)SFX.win();else SFX.bad();$$('.pans .item',b).forEach(el=>{el.classList.add(el.dataset.a===pick[1]?'right':'dim');el.disabled=true});
     const r=$('#pres',b);r.hidden=false;$('p',r).innerHTML=`<b>${ok?'Right.':'It is'} ${esc(it.t)}.</b> ${esc(it.mn.l)}`;if(Reader.has('mn-'+key)&&S.sound&&S.speak)Reader.one('mn-'+key)}
    else if(x){ac();if(x.dataset.x==='next')this.walk(k,gid);else{Sheet.close();go(f[4],{id:pick[1]})}}}})}
};

// ---- My Leaks: where your own Lichess games go wrong, and a drill for each
const Leaks={book:null,
 f4:f=>f.split(' ').slice(0,4).join(' '),
 mkbook(){if(this.book)return this.book;const B={};for(const id in DATA.openings.items){const it=DATA.openings.items[id],g=new Chess();for(const s of it.m){const k=this.f4(g.fen()),e=B[k]||(B[k]={m:{}});if(!e.m[strip(s)])e.m[strip(s)]={t:it.t,id};if(!g.move(s))break}}return this.book=B},
 async fetch(u){const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),25000),h={Accept:'application/x-ndjson'};if(S.ltok)h.Authorization='Bearer '+S.ltok;
  try{const r=await fetch(`https://lichess.org/api/games/user/${encodeURIComponent(u)}?max=100&rated=true&opening=true&moves=true`,{signal:ctl.signal,headers:h});clearTimeout(tm);if(r.status===404)return {err:'Lichess has no player called '+u+'.'};if(r.status===429)return {err:'Lichess asks us to wait a minute. Try again shortly.'};if(!r.ok)return {err:'Lichess answered '+r.status+'.'};
   const txt=await r.text();return {games:txt.split('\n').filter(Boolean).map(l=>{try{return JSON.parse(l)}catch(e){return null}}).filter(x=>x&&x.variant==='standard'&&x.moves)}}catch(e){clearTimeout(tm);return {err:'Lichess could not be reached. Check the connection.'}}},
 analyse(games,u){const B=this.mkbook(),pos={},fam={},pts=[],lu=u.toLowerCase();let n=0;
  for(const gm of games){const W=gm.players&&gm.players.white,Bk=gm.players&&gm.players.black,wn=W&&W.user&&(W.user.name||W.user.id||'').toLowerCase(),bn=Bk&&Bk.user&&(Bk.user.name||Bk.user.id||'').toLowerCase();if(wn!==lu&&bn!==lu)continue;const meW=wn===lu,res=gm.winner?((gm.winner==='white')===meW?1:0):.5;n++;
   const me=meW?W:Bk;if(me&&me.rating&&gm.createdAt)pts.push([gm.createdAt/864e5,me.rating,gm.speed]);
   const nm=((gm.opening&&gm.opening.name)||'Unnamed opening').split(':')[0].split(',')[0],fk=nm+'|'+(meW?'w':'b'),F=fam[fk]||(fam[fk]={name:nm,c:meW?'w':'b',n:0,s:0,w:0,l:0});F.n++;F.s+=res;if(res===1)F.w++;if(res===0)F.l++;
   const g=new Chess(),mv=gm.moves.split(' ');for(let i=0;i<Math.min(mv.length,20);i++){const key=this.f4(g.fen()),mine=(i%2===0)===meW,m=g.move(mv[i]);if(!m)break;
    if(mine){const e=pos[key]||(pos[key]={path:mv.slice(0,i),name:nm,by:{}}),b=e.by[strip(m.san)]||(e.by[strip(m.san)]={n:0,s:0,l:0,w:0});b.n++;b.s+=res;if(res===0)b.l++;if(res===1)b.w++}}}
  // a leak: from the second move on, one move of yours played three times or more that scores 35 percent or less
  const cand=[];for(const k in pos){const e=pos[k];if(e.path.length<2)continue;for(const san in e.by){const b=e.by[san];if(b.n<3||b.s/b.n>.35)continue;
    let alt=null;for(const o in e.by){const x=e.by[o];if(o!==san&&x.n>=2&&x.s/x.n>=b.s/b.n+.2&&(!alt||x.s/x.n>e.by[alt].s/e.by[alt].n))alt=o}
    const bk=B[k],bm=bk?Object.keys(bk.m).find(x=>x!==san)||null:null;
    cand.push({path:e.path,full:e.path.map(strip).concat(san).join(' ')+' ',san,n:b.n,l:b.l,alt,dev:!!bk&&!bk.m[san],better:alt?null:bm,name:e.name,move:Math.floor(e.path.length/2)+1,c:e.path.length%2?'b':'w',bad:b.n*(.5-b.s/b.n)})}}
  // the same lost games show up at every move along the way: keep one place per run of moves.
  // Best is the deepest move where another move of yours does better; next, the first move that leaves your lesson lines; otherwise the last repeated move.
  cand.sort((a,b)=>a.path.length-b.path.length);const groups=[];for(const c of cand){const g=groups.find(g=>g.some(x=>c.full.startsWith(x.full)));if(g)g.push(c);else groups.push([c])}
  const keep=groups.map(g=>g.filter(x=>x.alt).pop()||g.find(x=>x.dev)||g[g.length-1]).sort((a,b)=>b.bad-a.bad).slice(0,4);
  const fams=Object.values(fam).filter(f=>f.n>=3),best=fams.slice().sort((a,b)=>b.s/b.n-a.s/a.n)[0],worst=fams.slice().sort((a,b)=>a.s/a.n-b.s/b.n).slice(0,3);
  // rating trend for the kind of game played most: a straight line through the ratings, read four weeks ahead
  let trend=null;const cnt={};pts.forEach(p=>cnt[p[2]]=(cnt[p[2]]||0)+1);const sp=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0],P=pts.filter(p=>p[2]===sp).sort((a,b)=>a[0]-b[0]);
  if(P.length>=8){const x0=P[0][0],xs=P.map(p=>p[0]-x0),ys=P.map(p=>p[1]),mx=xs.reduce((a,b)=>a+b,0)/xs.length,my=ys.reduce((a,b)=>a+b,0)/ys.length;let sxy=0,sxx=0;xs.forEach((x,i)=>{sxy+=(x-mx)*(ys[i]-my);sxx+=(x-mx)*(x-mx)});const k=sxx>0?sxy/sxx:0,c=my-k*mx,sd=Math.sqrt(ys.reduce((a,y,i)=>a+Math.pow(y-(k*xs[i]+c),2),0)/ys.length),xl=xs[xs.length-1];
   trend={speed:sp,now:ys[ys.length-1],then:Math.round(k*(xl+28)+c),sd:Math.round(sd),ys,slope:k}}
  return {n,leaks:keep,best:best&&best.s/best.n>=.55?best:null,worst,trend}},
 bar(label,val,pct,bad){return `<div class="lbar"><div><span>${esc(label)}</span><b>${esc(val)}</b></div><i><u class="${bad?'bad':'good'}" style="width:${Math.max(4,Math.min(100,pct))}%"></u></i></div>`},
 render(b,A,u){if(!A.n){$('#lkout',b).innerHTML=`<p class="note">No rated standard games were found for ${esc(u)}.</p>`;return}let h=`<h3>Where your last ${A.n} games went wrong</h3>`;
  if(A.leaks.length)h+=A.leaks.map((L,i)=>this.bar(`${L.name}, move ${L.move}: you play ${L.san}${L.alt?', you do better with '+L.alt:L.better?', a lesson line plays '+L.better:''}`,`lost ${L.l} of ${L.n}`,100*L.l/L.n,true)+`<div class="row"><button type="button" class="btn${i?' plain':''}" data-d="${i}">Drill this leak</button></div>`).join('');
  else h+=`<p class="note">No single move loses again and again in the first ten moves. That is a good sign. Your weakest openings are below.</p>`+A.worst.map(f=>this.bar(`${f.name} as ${sideName(f.c)}`,`won ${f.w} of ${f.n}`,100*f.s/f.n,f.s/f.n<.5)).join('');
  if(A.best)h+=`<h3>Your strongest opening</h3>`+this.bar(`${A.best.name} as ${sideName(A.best.c)}`,`won ${A.best.w} of ${A.best.n}`,100*A.best.s/A.best.n,false);
  if(A.trend){const T=A.trend,ys=T.ys,lo=Math.min(...ys,T.then-T.sd),hi=Math.max(...ys,T.then+T.sd),X=i=>(i/(ys.length-1)*200).toFixed(1),Y=v=>(56-(v-lo)/Math.max(1,hi-lo)*52).toFixed(1);
   h+=`<h3>Rating forecast · ${esc(T.speed)}</h3><svg class="lspark" viewBox="0 0 260 60" role="img" aria-label="Rating over your last games with a four-week forecast"><polygon points="200,${Y(T.now)} 258,${Y(T.then+T.sd)} 258,${Y(T.then-T.sd)}" fill="#57b386" fill-opacity=".45"/><polyline points="${ys.map((v,i)=>X(i)+','+Y(v)).join(' ')}" fill="none" stroke="#140c08" stroke-width="2"/><polyline points="200,${Y(T.now)} 258,${Y(T.then)}" fill="none" stroke="#1f5c44" stroke-width="2" stroke-dasharray="5 4"/></svg><p class="note">Now ${T.now}. On this trend about <b>${T.then}</b> in four weeks, likely between ${T.then-T.sd} and ${T.then+T.sd}. A straight-line estimate, not a promise.</p>`}
  h+=`<p class="note">Read from the public games of ${esc(u)}. Nothing is stored except this summary, on this device.</p>`;$('#lkout',b).innerHTML=h;this.A=A},
 drill(i){const L=this.A&&this.A.leaks[i];if(!L)return;Sheet.close();go('explore',{moves:L.path,flip:L.c==='b'});later(()=>{coach('Your leak',`Here you usually play ${L.san} and lose. ${L.alt?'You do better with '+L.alt+'.':L.better?'A lesson line plays '+L.better+'.':'Look at the green arrow: that is the stronger move.'}`,{piece:'k',color:L.c})},700)},
 async open(){use('leaks');Sheet.open('My Leaks',`<p class="note">Reads your last 100 rated games on Lichess, finds the moves that keep losing for you, and turns each one into a drill.</p><div class="lkf"><label for="lku">Lichess name</label><input id="lku" type="text" autocapitalize="none" autocomplete="off" spellcheck="false" value="${esc(S.luser||'')}"><button type="button" class="btn" data-x="go">Find my leaks</button></div><div id="lkout" aria-live="polite"></div>`,b=>{
   const run=async()=>{const u=$('#lku',b).value.trim();if(!u){$('#lkout',b).innerHTML='<p class="note">Type your Lichess name first.</p>';return}S.luser=u;saveS();$('#lkout',b).innerHTML='<p class="note">Reading your games…</p>';const r=await this.fetch(u);if(!document.contains(b))return;if(r.err){$('#lkout',b).innerHTML=`<p class="note">${esc(r.err)}</p>`;return}this.render(b,this.analyse(r.games,u),u)};
   b.onclick=e=>{const x=e.target.closest('[data-x]'),d=e.target.closest('[data-d]');if(x){ac();run()}else if(d){ac();this.drill(+d.dataset.d)}};
   if(S.luser)run();else if(S.ltok)Lichess.account().then(w=>{if(w&&document.contains(b)&&!$('#lku',b).value){$('#lku',b).value=w;run()}})})}
};

// ---- The Regulars: three opponents who choose the moves real players choose at their level
const REG=[{k:'gambler',n:'The Gambler',pc:'n',col:'#c9503f',elo:1100,rat:'1000,1200',T:110,depth:6,wild:.12,q:'Take the pawn. I dare you.',d:'Gives up pawns to attack and forgets his own king.'},
 {k:'wall',n:'The Wall',pc:'r',col:'#3f8f6a',elo:1500,rat:'1400,1600',T:55,depth:9,wild:.03,q:'I can wait all night.',d:'Trades everything and waits for you to over-reach.'},
 {k:'trick',n:'The Trickster',pc:'b',col:'#5b76b8',elo:1900,rat:'1800,2000',T:22,depth:12,wild:0,q:'I know your favourite line.',d:'Sets the traps hidden in the lines you play most.'}];
const Regulars={
 style(R,g,m){let w=1;const cap=m.flags.includes('c')||m.flags.includes('e');if(R.k==='gambler'){if(cap||m.san.includes('+'))w*=1.7;if(m.piece==='p'&&'fgh'.includes(m.to[0]))w*=1.3}else if(R.k==='wall'){if(cap)w*=1.5;if(m.san.includes('O-O'))w*=2}else{if(m.san.includes('+'))w*=1.3}return w},
 sample(c){let tot=0;c.forEach(x=>tot+=x[1]);let r=Math.random()*tot;for(const x of c){r-=x[1];if(r<=0)return x[0]}return c[0][0]},
 async pick(fen,R){const g=new Chess(fen),legal=g.moves({verbose:true});if(!legal.length)return null;const by={};legal.forEach(m=>by[uci(m)]=m);const ply=(+fen.split(' ')[5]-1)*2+(g.turn()==='b'?1:0);
  // in the opening: what players of that rating really choose (needs Lichess connected)
  if(ply<20&&S.ltok&&!Lichess.down){const r=await Lichess.get(`/lichess?variant=standard&speeds=blitz,rapid,classical&ratings=${R.rat}&moves=10&topGames=0&recentGames=0&fen=${encodeURIComponent(fen)}`);
   if(r.ok&&r.j&&r.j.moves){const c=r.j.moves.map(x=>[x.uci,x.white+x.draws+x.black]).filter(x=>by[x[0]]&&x[1]>=5).map(x=>[x[0],x[1]*this.style(R,g,by[x[0]])]);if(c.length){this.src='people';return this.sample(c)}}}
  // otherwise: the engine's best few moves, chosen with a human amount of wobble
  this.src='engine';if(R.wild&&Math.random()<R.wild&&legal.length>4)return uci(legal[Math.floor(Math.random()*legal.length)]);
  const r=await Engine.run(fen,{multipv:4,depth:R.depth,ms:700,group:'play',pri:3,fb:true});if(!r||!r.length)return uci(legal[0]);const top=cpOf(r[0]);
  return this.sample(r.filter(l=>by[l.uci]).map(l=>[l.uci,Math.exp(Math.max(-8,(cpOf(l)-top)/R.T))*this.style(R,g,by[l.uci])]))},
 open(){use('regulars');const rec=ST.reg||{};Sheet.open('The Regulars',`<p class="note">Three opponents who play like people. They choose the moves real players choose at their level, slips included.${S.ltok?'':' Connect Lichess in the menu and their openings come from real games.'}</p>
${REG.map(R=>{const r=rec[R.k]||{w:0,l:0,d:0},n=r.w+r.l+r.d;return `<div class="regc"><div class="regh"><span class="rega" style="background:${R.col}"><svg viewBox="0 0 100 100" class="mact w" aria-hidden="true"><use href="#c-${R.pc}"/></svg></span><span><b>${R.n}</b><small>Club strength: about ${R.elo}</small><i>&ldquo;${R.q}&rdquo;</i><small>${R.d}</small></span></div>${Leaks.bar('Your record',n?`won ${r.w} of ${n}`:'no games yet',n?100*r.w/n:0,false)}<div class="row"><button type="button" class="btn" data-r="${R.k}">Sit down</button></div></div>`}).join('')}`,b=>{
   b.onclick=e=>{const x=e.target.closest('[data-r]');if(x){ac();Sheet.close();Modes.play.cfg.vs='cpu';go('play',{reg:x.dataset.r})}}})}
};

// ---- A Friend at the Table: play by link, no accounts. Every move makes a link to send.
const Table={
 all(){return LS.get('tables',{})},
 put(t){const a=this.all();a[t.id]=t;const ids=Object.keys(a);if(ids.length>12)delete a[ids.sort((x,y)=>(a[x].at||0)-(a[y].at||0))[0]];LS.set('tables',a)},
 game(mv){const g=new Chess();for(const u of mv){if(!g.move(mvU(u)))return null}return g},
 // the link is for the OTHER player, so it carries the other colour
 link(t){return location.origin+location.pathname+'#t='+t.id+'.'+(t.me==='w'?'b':'w')+'.'+t.mv.join('_')},
 create(me){const id=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join('');const t={id,me,mv:[],at:Date.now()};this.put(t);return t},
 fromHash(v){const p=String(v||'').split('.');if(p.length<2||!/^[A-Z0-9]{4,8}$/.test(p[0])||!/^[wb]$/.test(p[1]))return false;const mv=p[2]?p[2].split('_').filter(Boolean):[];if(mv.some(u=>!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(u))||!this.game(mv)){toast('That table link is damaged.');return true}
  const old=this.all()[p[0]];if(old&&old.me!==p[1]){toast('That is your own link. Send it to your friend.',4500);go('friend',{id:p[0]});return true}
  if(old&&old.mv.length>=mv.length){if(old.mv.slice(0,mv.length).join()!==mv.join())toast('That link does not match your game. Showing your game.',4500);else if(old.mv.length>mv.length)toast('That link is older than your game.',3500);go('friend',{id:p[0]});return true}
  this.put({id:p[0],me:p[1],mv,at:Date.now()});go('friend',{id:p[0],fresh:true});return true},
 open(){use('friend');const a=this.all(),ids=Object.keys(a).sort((x,y)=>(a[y].at||0)-(a[x].at||0));Sheet.open('A Friend at the Table',`<p class="note">Play a friend anywhere, with no accounts. After each move you send a link by message. Your friend opens it, sees your move, and sends one back.</p>
<div class="row"><button type="button" class="btn" data-n="w">New table: I am White</button><button type="button" class="btn plain" data-n="b">I am Black</button></div>
${ids.length?`<h3>Your tables</h3><ul class="list">${ids.map(id=>{const t=a[id],g=this.game(t.mv),mine=g&&g.turn()===t.me;return `<li><button type="button" class="item" data-id="${id}"><span><b>Table ${id} · you are ${sideName(t.me)}</b><small class="ust">${g&&g.game_over()?'Finished':mine?'Your move':'Waiting for your friend'} · ${t.mv.length} move${t.mv.length===1?'':'s'}</small></span></button></li>`}).join('')}</ul>`:''}`,b=>{
   b.onclick=e=>{const n=e.target.closest('[data-n]'),x=e.target.closest('[data-id]');if(n){ac();const t=this.create(n.dataset.n);Sheet.close();go('friend',{id:t.id})}else if(x){ac();Sheet.close();go('friend',{id:x.dataset.id})}}})}
};
Modes.friend={tab:'play',
 h:{canPick:(s,p)=>{const F=Modes.friend;return F.phase==='move'&&p.color===F.t.me&&p.color===G.turn()},move:mv=>Modes.friend.move(mv)},
 enter(a,t){const T=this.t=Table.all()[a.id];if(!T){toast('That table is not on this device.');go('hub',{k:'play'});return}G=Table.game(T.mv)||new Chess();Board.game=G;Board.setFlip(T.me==='b');Board.last=lastMove();Board.render();evalBar(null);this.sent=true;this.state();
  if(a.fresh&&Board.last){const m=Board.last;Board.show(m);Voice.say(moveKeys(m))}},
 state(){const T=this.t,over=G.game_over(),mine=G.turn()===T.me;setHead('A Friend at the Table',`Table ${T.id} · you are ${sideName(T.me)}`);
  if(over){this.phase='over';Board.locked=true;const msg=G.in_checkmate()?`${sideName(G.turn()==='w'?'b':'w')} wins by checkmate.`:'The game is a draw.';coach('Game over',msg+(this.sent?'':' Send the link so your friend sees it.'),{piece:'k',color:T.me})}
  else if(mine){this.phase='move';Board.locked=false;coach('Your move',T.mv.length?'Your friend has moved. Make your move, then send it.':'Make the first move, then send it to your friend.',{piece:'k',color:T.me})}
  else if(!this.sent){this.phase='send';Board.locked=true;coach('Send your move',`Tap Send. Your friend opens the link and sees ${T.mv.length?moveWords(lastMove()):'the table'}.`,{piece:'k',color:T.me})}
  else{this.phase='wait';Board.locked=true;coach(T.mv.length?'Waiting for your friend':'Invite your friend',T.mv.length?'When the reply comes, open the link in the message.':'You are Black, so your friend moves first. Send the invitation.',{piece:'k',color:T.me})}
  const send=this.phase==='send'||(this.phase==='wait')||(this.phase==='over');
  setActs([{icon:'play',label:this.phase==='wait'&&this.sent&&T.mv.length?'Send again':(T.mv.length?'Send move':'Invite'),pri:this.phase==='send'||(this.phase==='wait'&&!T.mv.length),fn:()=>this.send()},{icon:'undo',label:'Undo',fn:()=>this.undo()},{icon:'lib',label:'Tables',fn:()=>Table.open()},{icon:'chart',label:'Review',fn:()=>UI.review(G.pgn(),T.me)},{icon:'more',label:'More',fn:()=>UI.more()}])},
 move(mv){const T=this.t,fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;T.mv.push(uci(m));T.at=Date.now();Table.put(T);Board.arrows([]);Board.show(m);told(fen,m,prev,{brief:true});this.sent=false;this.state()},
 undo(){const T=this.t;if(this.sent||!T.mv.length||G.turn()===T.me){toast(this.sent?'That move has been sent already.':'Nothing to take back.');return}G.undo();T.mv.pop();Table.put(T);Board.last=lastMove();Board.render();SFX.tick();this.sent=true;this.state()},
 async send(){const T=this.t,url=Table.link(T),m=lastMove(),text=T.mv.length?`My move: ${m.san}. Your turn at our table.`:'Sit down at my chess table. You are White: make the first move.';this.url=url;
  try{if(navigator.share){await navigator.share({title:'The Great Divan',text,url})}else{await navigator.clipboard.writeText(text+' '+url);toast('Link copied. Paste it into a message to your friend.',4500)}this.sent=true;this.state()}
  catch(e){if(e&&e.name==='AbortError')return;try{await navigator.clipboard.writeText(text+' '+url);toast('Link copied. Paste it into a message to your friend.',4500);this.sent=true;this.state()}catch(_){Sheet.open('Send this link',`<p class="note">Copy this link and send it to your friend.</p><p class="dtxt" style="word-break:break-all">${esc(url)}</p>`);this.sent=true;this.state()}}}
};

// ===== wiring for the new add-ons: the add-ons list, the Story page tiles, links =====
const AD2=[
 ['mnemo','🖼️','Memory pictures','Every lesson opens with its own cartoon and sentence','',()=>go('lesson',{id:nextId('o')})],
 ['tour','🎩','The walk-through','Story page › Take the tour','The masters explain the app',()=>Tour.open()],
 ['champ','👑',"The Champions' Table",'Story page › New at the Divan, or Menu › Add-ons','',()=>UI.champ()],
 ['leaks','📉','My Leaks','Story page › New at the Divan','Reads your public Lichess games',()=>Leaks.open()],
 ['regulars','🎭','The Regulars','Story page › New at the Divan','',()=>Regulars.open()],
 ['table','📱','Table Mode','Any opening lesson › More › Table mode','',()=>go('table',{id:(M===Modes.lesson&&M.id)||LS.get('last-o',null)||'italian'})],
 ['palace','🏛️','Memory Palace','Story page › New at the Divan','',()=>Palace.open()],
 ['cool','🌬️','Cool Head','Opens by itself after two slips; switch in the Menu','',()=>Cool.open(false)],
 ['blind','🙈','Blindfold Ladder','Story page › New at the Divan','',()=>go('blind',{})],
 ['describe','🔊','Describe the Board','Any board › More › Describe the board','',()=>{const was=!!M;if(!was)go('explore');later(()=>Describe.open(),was?0:700)}],
 ['friend','🤝','A Friend at the Table','Story page › New at the Divan','Play by link, one message per move',()=>Table.open()],
 ['cards','🃏','Pocket Cards','Story page › New at the Divan','',()=>Cards.open()]
];
AD2.forEach(a=>ADDONS.push([a[0],a[2],a[3],a[4],a[5]]));
const Wire={
 init(){if(S.cool===undefined)S.cool=true;const t=$('#today');if(t&&!$('#newad')){t.insertAdjacentHTML('afterend',`<div class="panel newad" id="newad"><h2>New at the Divan</h2><button type="button" class="btn" id="tourbtn">${ic('play')} Take the tour with the masters</button><p class="note">Three minutes. Five masters explain every room, then sing the method. Below: twelve new things to try.</p><div class="adgrid">${AD2.map((a,i)=>`<button type="button" class="adt" data-i="${i}"><span class="mbadge" aria-hidden="true">${a[1]}</span><b>${esc(a[2])}</b></button>`).join('')}</div></div>`);
   $('#newad').onclick=e=>{const b=e.target.closest('.adt');if(b){ac();AD2[+b.dataset.i][5]()}else if(e.target.closest('#tourbtn')){ac();Tour.open()}}}
  // closing a drawer always ends the breathing timer, so a game clock is never left paused
  const sc=Sheet.close.bind(Sheet);Sheet.close=function(){Cool.stop();sc()}},
 routes:{champ:()=>UI.champ(),palace:()=>Palace.open(),leaks:()=>Leaks.open(),regulars:()=>Regulars.open(),blind:()=>go('blind',{}),cards:()=>Cards.open(),cool:()=>Cool.open(false),tour:()=>Tour.open(),tables:()=>Table.open(),describe:()=>AD2.find(a=>a[0]==='describe')[5]()},
 hash(k,v){if(k==='t')return Table.fromHash(v);if(k==='table'&&DATA.openings.items[v]){go('table',{id:v});return true}if(this.routes[k]){this.routes[k]();return true}return false}
};

// ===== the walk-through: five masters of the old Divan explain the app, each in his own voice, and end with a song =====
// The portraits are cartoons drawn for this app (no photographs are used), and the lines were written for it.
const WHO={staunton:['Howard Staunton','England, 1810 to 1874','#2f3a4a'],anderssen:['Adolf Anderssen','Breslau, 1818 to 1879','#3a2f2a'],morphy:['Paul Morphy','New Orleans, 1837 to 1884','#22262e'],steinitz:['Wilhelm Steinitz','Prague, 1836 to 1900','#3b3426'],lasker:['Emanuel Lasker','Berlinchen, 1868 to 1941','#2a2f2c']};
const TRY=[['Start the first story',()=>go('lesson',{id:nextId('o')})],['Open an opening',()=>go('lesson',{id:nextId('o')})],['Open the Free Map',()=>go('explore')],['Open the Forge',()=>go('hub',{k:'mid'})],["Open the King's Walk",()=>go('hub',{k:'end'})],['See the new rooms',()=>{UI.goTab('story');later(()=>{const e=$('#newad');if(e)e.scrollIntoView({block:'start'})},300)}],['Start today\'s ten minutes',()=>go('hub',{k:'open'})],null];
const Tour={i:0,au:null,flap:0,auto:true,on:false,sk:0,
 // drawn from written descriptions of the men (see NOTES): Staunton tall with a leonine head and a gold-sprigged scarf, Anderssen the bald schoolmaster,
 // Morphy small, pale and boyish with dark eyes, Steinitz a great forehead over a brick-red beard, Lasker dapper in pince-nez and moustache
 head(w,cls){const P={staunton:{skin:'#efc49c',hair:'#3a2a20',hi:'#6b4d3a',wide:1},anderssen:{skin:'#f0c8a0',hair:'#9a9086',hi:'#c9c1b6',old:1},morphy:{skin:'#f7e0c8',hair:'#231813',hi:'#4d382c',slim:1},steinitz:{skin:'#eebb96',hair:'#9a9086',hi:'#c9c1b6',wide:1,old:1,big:1},lasker:{skin:'#f0c8a0',hair:'#2a211c',hi:'#57463b',slim:1}}[w],S1=P.skin,H=P.hair,coat=WHO[w][2];
  const face=P.big?'M44 94c0-44 26-66 56-66s56 22 56 66c0 44-24 76-56 76s-56-32-56-76z':P.slim?'M52 98c0-38 21-60 48-60s48 22 48 60c0 42-20 68-48 68s-48-26-48-68z':'M48 96c0-40 24-62 52-62s52 22 52 62c0 44-22 72-52 72s-52-28-52-72z';
  const shade=P.big?'M100 28c30 0 56 22 56 66 0 44-24 76-56 76 22-16 32-44 32-76 0-32-12-56-32-66z':P.slim?'M100 38c27 0 48 22 48 60 0 42-20 68-48 68 18-14 27-38 27-68 0-28-9-50-27-60z':'M100 34c28 0 52 22 52 62 0 44-22 72-52 72 20-14 30-40 30-72 0-30-10-52-30-62z';
  const body=P.wide?'M4 232c4-46 32-60 96-60s92 14 96 60z':P.slim?'M30 232c4-40 26-56 70-56s66 16 70 56z':'M16 232c4-46 34-60 84-60s80 14 84 60z';
  const hair={staunton:`<path d="M42 98c-10-48 18-78 58-78 40 0 68 30 58 78-4-20-12-32-26-40-22 10-50 8-66-4-12 8-18 22-24 44z" fill="${H}"/><path d="M50 102c-1 22 5 40 18 50 0-12-2-20-6-28-4-8-7-14-6-22zM150 102c1 22-5 40-18 50 0-12 2-20 6-28 4-8 7-14 6-22z" fill="${H}"/><path d="M64 42q16-12 34-8M108 34q20 0 32 14M52 66q4-12 12-18" fill="none" stroke="${P.hi}" stroke-width="3"/>`,
   anderssen:`<path d="M46 108c-12-24-6-50 10-62-2 22-2 40 0 60zM154 108c12-24 6-50-10-62 2 22 2 40 0 60z" fill="${H}"/><path d="M48 112c-2 18 4 32 14 42 0-14-2-26-6-40zM152 112c2 18-4 32-14 42 0-14 2-26 6-40z" fill="${H}"/><path d="M72 50q28-10 56 0" fill="none" stroke="${H}" stroke-width="2.5" opacity=".6"/>`,
   morphy:`<path d="M50 96c-6-38 16-64 50-64 32 0 56 22 50 62-8-20-22-32-42-34-12 10-36 16-48 12-4 6-8 14-10 24z" fill="${H}"/><path d="M62 58q16-16 40-14" fill="none" stroke="${P.hi}" stroke-width="3"/>`,
   steinitz:`<path d="M42 104c-12-30 0-60 24-70-8 16-10 32-8 46-6 6-12 14-16 24zM158 104c12-30 0-60-24-70 8 16 10 32 8 46 6 6 12 14 16 24z" fill="${H}"/>`,
   lasker:`<path d="M48 100c-8-40 16-70 52-70 36 0 60 28 52 68-6-20-14-32-26-38-18 10-42 10-56 0-12 8-18 20-22 40z" fill="${H}"/><path d="M64 52q18-14 40-10M112 42q16 2 24 14" fill="none" stroke="${P.hi}" stroke-width="3"/>`}[w];
  const beard=w==='steinitz'?`<path d="M46 120c-4 50 18 84 54 84s58-34 54-84c-10 18-24 24-36 22-6-4-30-4-36 0-12 2-26-4-36-22z" fill="#a8482c"/><path d="M70 168q30 22 60 0M78 184q22 12 44 0" fill="none" stroke="#7a2f1c" stroke-width="2.5"/>`:'';
  const tash=w==='steinitz'?`<path d="M72 142q28-16 56 0q-28 10-56 0z" fill="#8f3a22"/>`:w==='lasker'?`<path d="M72 138q14-12 28-4q14-8 28 4q-12 10-28 2q-16 8-28-2z" fill="${H}"/>`:'';
  const neckwear=w==='staunton'?`<path d="M80 172l20 40 20-40z" fill="#2e6b4f"/><path d="M92 196h.1M108 196h.1M100 206h.1" stroke="#f2b830" stroke-width="4"/><path d="M78 166q22 14 44 0l-6 26q-16 10-32 0z" fill="#8f2b25"/><path d="M90 176h.1M110 176h.1M100 172h.1M94 186h.1M106 186h.1" stroke="#f2b830" stroke-width="3.5"/><path d="M96 181h8" stroke="#f2b830" stroke-width="2.5"/>`:`<path d="M80 172l20 36 20-36z" fill="#fbf3df"/><path d="M100 186l-22-11v22zM100 186l22-11v22z" fill="#140c08"/><circle cx="100" cy="186" r="4.5" fill="#140c08"/>`;
  const glass=w==='lasker'?`<ellipse cx="80" cy="100" rx="14.5" ry="12.5" fill="none" stroke-width="3"/><ellipse cx="120" cy="100" rx="14.5" ry="12.5" fill="none" stroke-width="3"/><path d="M94 97q6-6 12 0" fill="none" stroke-width="3"/><path d="M134 104q12 26 2 72" fill="none" stroke-width="2"/>`:'';
  const brow=w==='staunton'||w==='steinitz'?'<path d="M66 88q13-10 27-3M107 85q14-7 27 3" fill="none" stroke-width="6.5"/>':w==='morphy'?'<path d="M69 87q11-6 22-2M109 85q11-4 22 2" fill="none" stroke-width="4"/>':'<path d="M68 86q12-8 24-2M108 84q12-6 24 2" fill="none" stroke-width="5"/>';
  const lines=P.old?`<path d="M76 58q24-7 48 0M82 68q18-5 36 0" fill="none" stroke="#b98a6a" stroke-width="2.2"/><path d="M62 112q4 6 2 12M138 112q-4 6-2 12" fill="none" stroke="#b98a6a" stroke-width="2.2"/>`:'';
  const iris=w==='morphy'?'#1b120d':'#5a3a22',er=w==='morphy'?5:4.2,my=w==='steinitz'?154:146;
  return `<svg class="th ${cls||''}" data-w="${w}" viewBox="0 0 200 232" role="img" aria-label="Cartoon portrait of ${WHO[w][0]}"><g stroke="#140c08" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="${body}" fill="${coat}"/><path d="M60 200l20 10M140 200l-20 10" fill="none" stroke="#00000066" stroke-width="3"/>${neckwear}<path d="M84 150h32v24c-8 8-24 8-32 0z" fill="${S1}"/><path d="M84 160q16 10 32 0v-8H84z" fill="#000" opacity=".14" stroke="none"/><ellipse cx="46" cy="108" rx="8" ry="13" fill="${S1}"/><ellipse cx="154" cy="108" rx="8" ry="13" fill="${S1}"/><path d="${face}" fill="${S1}"/><path d="${shade}" fill="#000" opacity=".09" stroke="none"/><circle cx="68" cy="126" r="10" fill="#e3806c" opacity=".3" stroke="none"/><circle cx="132" cy="126" r="10" fill="#e3806c" opacity=".3" stroke="none"/>${lines}${beard}${hair}<g class="teyes"><ellipse cx="80" cy="100" rx="9.5" ry="7.5" fill="#fff"/><ellipse cx="120" cy="100" rx="9.5" ry="7.5" fill="#fff"/><circle cx="81" cy="101" r="${er}" fill="${iris}" stroke-width="2"/><circle cx="121" cy="101" r="${er}" fill="${iris}" stroke-width="2"/><circle cx="82.5" cy="99.5" r="1.4" fill="#fff" stroke="none"/><circle cx="122.5" cy="99.5" r="1.4" fill="#fff" stroke="none"/></g>${brow}<path d="M100 104q-9 19-3 23q7 3 13-1" fill="none"/>${tash}<path class="m0" d="M86 ${my}q14 7 28 0" fill="none" stroke-width="4.5"/><g class="m1"><ellipse cx="100" cy="${my+2}" rx="11" ry="8" fill="#5a1a16"/><path d="M93 ${my+5}q7 4 14 0" fill="#e07a6f" stroke-width="2"/></g>${glass}</g></svg>`},
 open(){use('tour');this.close(true);this.on=true;this.i=0;this.auto=true;Voice.stop();Reader.stop();const n=TOUR.filter(c=>c.k[0]==='t').length;this.n=n+1;
  document.body.insertAdjacentHTML('beforeend',`<div id="tour" class="tour" role="dialog" aria-modal="true" aria-label="The walk-through"><div class="ttop"><b>The walk-through</b><button type="button" class="tbtn" id="tx" aria-label="Close the walk-through">${ic('x')}</button></div><div class="tmid" id="tmid"><div class="tstage" id="tstage"></div><p class="tsay" id="tsay" aria-live="polite"></p><small class="tnote">The masters are cartoons drawn for this app. Their lines were written for it.</small></div><div class="tdots" id="tdots" role="img"></div>
<div class="trow"><button type="button" class="btn plain" id="tb">${ic('prev')} Back</button><button type="button" class="btn plain" id="tp">${ic('pause')} Pause</button><button type="button" class="btn" id="tn">Next ${ic('next')}</button></div><button type="button" class="btn plain ttry" id="tgo"></button></div>`);
  this.au=new Audio();this.au.addEventListener('playing',()=>this.talk(true));this.au.addEventListener('pause',()=>this.talk(false));this.au.addEventListener('ended',()=>{this.talk(false);this.ended()});this.au.addEventListener('error',()=>{this.talk(false)});
  $('#tx').onclick=()=>this.close();$('#tb').onclick=()=>this.show(this.i-1);$('#tn').onclick=()=>this.show(this.i+1);$('#tp').onclick=()=>this.pause();$('#tgo').onclick=()=>{const t=TRY[this.i];this.close();if(t)t[1]()};
  this.key=e=>{if(e.key==='Escape')this.close();else if(e.key==='ArrowRight')this.show(this.i+1);else if(e.key==='ArrowLeft')this.show(this.i-1)};document.addEventListener('keydown',this.key);this.show(0);try{$('#tn').focus({preventScroll:true})}catch(e){}},
 close(quiet){this.on=false;this.talk(false);clearTimeout(this.tm);if(this.au){try{this.au.pause()}catch(e){}this.au=null}const t=$('#tour');if(t)t.remove();if(this.key)document.removeEventListener('keydown',this.key);this.key=null},
 url(k){return `audio/tour/${k}.mp3?h=${TOURH[k]||BUILD}`},
 play(k){if(!this.au||!S.sound)return;this.au.src=this.url(k);const p=this.au.play();if(p&&p.catch)p.catch(()=>{})},
 talk(on){clearInterval(this.flap);this.flap=0;const h=$('#tour .th.act');$$('#tour .th').forEach(x=>x.classList.remove('o'));if(on&&h&&!calm())this.flap=setInterval(()=>{h.classList.toggle('o',Math.random()<.62)},105)},
 pause(){if(!this.au)return;const b=$('#tp');if(this.au.paused&&this.au.src){this.auto=true;this.au.play().catch(()=>{});b.innerHTML=ic('pause')+' Pause'}else{this.auto=false;this.au.pause();clearTimeout(this.tm);b.innerHTML=ic('play')+' Play'}},
 show(i){if(!this.on)return;clearTimeout(this.tm);if(i>=this.n){this.close();return}i=Math.max(0,i);this.i=i;const song=i===this.n-1;try{this.au.pause()}catch(e){}this.talk(false);
  $('#tdots').innerHTML=Array.from({length:this.n},(_,k)=>`<i${k===i?' class="on"':''}></i>`).join('');$('#tdots').setAttribute('aria-label',`Part ${i+1} of ${this.n}`);$('#tb').disabled=i===0;$('#tn').innerHTML=(i===this.n-1?'Done ':'Next ')+ic(i===this.n-1?'check':'next');
  const t=TRY[i],g=$('#tgo');g.hidden=!t;if(t)g.textContent=t[0];$('#tmid').scrollTop=0;
  if(song){this.sk=0;$('#tstage').innerHTML=`<div class="tchoir">${['morphy','anderssen','staunton','steinitz','lasker'].map(w=>this.head(w,'sm')).join('')}</div><div class="tname"><b>The Divan song</b><small>Four lines to remember the whole method</small></div>`;
   $('#tsay').innerHTML=TOUR.filter(c=>c.k[0]==='s').map((c,k)=>`<span id="tl${k}">${esc(c.x)}</span>`).join('<br>');this.line(0);return}
  const c=TOUR[i],w=WHO[c.w];$('#tstage').innerHTML=`${this.head(c.w,'act')}<div class="tname"><b>${w[0]}</b><small>${w[1]} · ${esc(c.h)}</small></div>`;$('#tsay').textContent=c.x;this.play(c.k)},
 // the song: one line each, a small tune under it, the singer's head lit
 line(k){const L=TOUR.filter(c=>c.k[0]==='s');if(!this.on||k>=L.length)return;this.sk=k;$$('#tour .th').forEach(h=>h.classList.toggle('act',h.dataset.w===L[k].w));L.forEach((_,j)=>{const e=$('#tl'+j);if(e)e.classList.toggle('on',j===k)});
  [[392,440,494,523],[523,494,440,392],[440,494,523,587],[587,523,494,523,659]][k].forEach((f,j)=>tone(f,.22,'triangle',.05,j*.24));this.play(L[k].k)},
 ended(){if(!this.on)return;if(this.i===this.n-1){if(this.sk<3){this.tm=setTimeout(()=>this.line(this.sk+1),260)}else{$$('#tour .th').forEach(h=>h.classList.add('act','bow'));[523,659,784].forEach((f,j)=>tone(f,.5,'triangle',.06,j*.08))}return}
  if(this.auto)this.tm=setTimeout(()=>this.show(this.i+1),900)}
};

// ===== Set A, sharpen your eye: one drill board for found moves, the Woodpecker, the Mate Gallery, Missed Shots,
// ===== the Three Looks before every move, and the Loose Piece Radar =====
const MATES=MORE.mates,SKEL=MORE.skel;
function printHTML(title,html){let p=$('#print');if(!p){p=document.createElement('div');p.id='print';document.body.appendChild(p)}p.innerHTML=`<h1>The Great Divan · ${esc(title)}</h1>${html}`;setTimeout(()=>{try{window.print()}catch(e){toast('Printing is not available here.')}},250)}
const PV={p:1,n:3,b:3,r:5,q:9,k:100};
// the drill sets: each item is a position with the move to find
const DS={
 wood:{title:'Woodpecker Loop',items:()=>Wood.items(),after:(it,ok,ms)=>Wood.done(it,ok,ms),next:()=>Wood.next(),back:()=>Wood.open()},
 mate:{title:'The Mate Gallery',items:()=>Mates.queue(),after:(it,ok)=>Mates.done(it,ok),next:()=>Mates.next(),back:()=>Mates.open()},
 missed:{title:'Missed Shots',items:()=>(ST.missed||[]).filter(x=>!x.ok),after:(it,ok)=>Missed.done(it,ok),next:()=>Missed.next(),back:()=>Missed.open()}};
Modes.drill={tab:'play',
 h:{canPick:(s,p)=>{const D=Modes.drill;return !D.solved&&p.color===G.turn()},move:mv=>Modes.drill.move(mv)},
 enter(a,t){const S0=DS[a.set],it=this.it=a.it;this.set=a.set;this.errs=0;this.solved=false;this.t0=Date.now();this.first=true;
  G=new Chess(it.fen);Board.game=G;Board.setFlip(G.turn()==='b');Board.last=null;Board.render();evalBar(null);setHead(S0.title,it.head||'');
  setActs([{icon:'lib',label:'List',fn:()=>S0.back()},{icon:'bulb',label:'Hint',fn:()=>this.hint()},{icon:'next',label:'Next',pri:false,fn:()=>S0.next()},{icon:'more',label:'More',fn:()=>UI.more()}]);
  coach(it.t||'Find the move',(it.sub?it.sub+' ':'')+`${sideName(G.turn())} to play.`,{piece:'k',color:G.turn()});Voice.say([G.turn()==='w'?'fb-wmove':'fb-bmove'])},
 hint(){const w=this.want();this.errs++;this.first=false;if(w){Voice.say(['fb-hint']);wiggleHint(w,this.errs>1)}},
 want(){const it=this.it,g=new Chess(it.fen);let m=null;try{m=g.move(it.ans[0],{sloppy:true})}catch(e){}return m?{from:m.from,to:m.to}:null},
 async move(mv){const it=this.it,t=RUN,m=G.move(mv);if(!m)return;Board.show(m);const san=strip(m.san);let ok=it.ans.some(a=>strip(a)===san)||(it.mate&&G.in_checkmate());
  if(!ok&&!it.mate&&it.cp!=null){Board.locked=true;const r=await Engine.run(G.fen(),{ms:500,depth:14,group:'play',pri:3,fb:true,wait:5000});if(t!==RUN)return;Board.locked=false;ok=!!(r&&r[0])&&!r[0].fb&&-cpOf(r[0])>=it.cp-40}
  if(ok){this.solved=true;Board.locked=true;const ms=Date.now()-this.t0;SFX.win();Board.burst(G.in_checkmate()?'MATE!':'SOLVED!',m.to,'green');Voice.say(['fb-solved'],true);DS[this.set].after(it,this.first,ms);
   coach('Solved',`${m.san}${it.why?'. '+it.why:''} ${Math.round(ms/100)/10} seconds.`,{piece:m.piece,color:m.color});setActs([{icon:'lib',label:'List',fn:()=>DS[this.set].back()},{icon:'next',label:'Next',pri:true,fn:()=>DS[this.set].next()},{icon:'more',label:'More',fn:()=>UI.more()}])}
  else{this.first=false;await sleep(500);if(t!==RUN)return;G.undo();Board.last=null;Board.render();SFX.bad();this.errs++;Cool.slip(.5);coach('Not that one','There is something stronger. Try again.',{piece:'k',color:G.turn()});Voice.say(['fb-better']);if(this.errs>=2)wiggleHint(this.want(),this.errs>=3)}}
};
// ---- the Woodpecker Loop: the same 24 knock-out positions, lap after lap, faster each time ----
const Wood={
 items(){if(this.L)return this.L;const P=DATA.plans.items;return this.L=Object.keys(P).filter(k=>P[k].line).map(k=>({k,fen:P[k].fen,ans:[P[k].line[0],...(P[k].accept||[])],t:P[k].t,sub:'',why:P[k].idea.split('. ')[0],cp:null}))},
 st(){return ST.wood||(ST.wood={laps:[],cur:null})},
 open(){use('wood');const W=this.st(),L=this.items(),c=W.cur,best=W.laps.length?Math.min(...W.laps.map(l=>l.ms)):0;
  const bar=(lab,l,on)=>`<div class="wbar"><div class="wbl"><span>${lab}</span><span>${fmtT(l.ms/1000)} · ${l.right} right</span></div><div class="lbar"><i style="width:${Math.max(4,Math.min(100,100*l.ms/(W.laps[0]?W.laps[0].ms:l.ms||1)))}%;background:${on?'var(--g)':'#cdbf9f'}"></i></div></div>`;
  Sheet.open('Woodpecker Loop',`<p class="note">${L.length} knock-out positions from the Forge. Solve them all, then do the same set again, faster. Each lap is a lap of the same course; the patterns sink in until you see them at a glance.</p>
${W.laps.map((l,i)=>bar('Lap '+(i+1),l,false)).join('')}${c?bar(`Lap ${W.laps.length+1}, so far`,{ms:c.ms,right:c.right},true)+`<p class="note">${c.i} of ${L.length} done in this lap.</p>`:''}
<div class="row"><button type="button" class="btn" data-w="go">${c?'Carry on with lap '+(W.laps.length+1):'Start lap '+(W.laps.length+1)}</button>${c?`<button type="button" class="btn plain" data-w="restart">Restart this lap</button>`:''}</div>${best?`<p class="note">Your fastest lap: ${fmtT(best/1000)}.</p>`:''}`,b=>{b.onclick=e=>{const x=e.target.closest('[data-w]');if(!x)return;ac();if(x.dataset.w==='restart')W.cur=null;saveST();Sheet.close();this.next()}})},
 next(){const W=this.st(),L=this.items();if(!W.cur)W.cur={i:0,ms:0,right:0};if(W.cur.i>=L.length){W.laps.push({ms:W.cur.ms,right:W.cur.right,d:today()});W.cur=null;saveST();toast('Lap finished. Same set again, faster.',4000);this.open();return}
  const it=Object.assign({},L[W.cur.i]),prev=(W.times||{})[it.k];it.head=`Lap ${W.laps.length+1} · ${W.cur.i+1} of ${L.length}`;it.sub=prev?`Last time: ${Math.round(prev/1000)} seconds. Beat it.`:'';go('drill',{set:'wood',it})},
 done(it,ok,ms){const W=this.st();if(!W.cur)return;W.cur.i++;W.cur.ms+=ms;if(ok)W.cur.right++;(W.times||(W.times={}))[it.k]=ms;saveST()}
};
// ---- the Mate Gallery: thirty named mates, each a picture; the ones you miss come back first ----
const Mates={
 st(){return ST.mates||(ST.mates={})},
 learned(){const s=this.st();return MATES.filter(m=>(s[m.k]||{}).n>0).length},
 queue(){const s=this.st(),t=today();return MATES.filter(m=>!s[m.k]||!s[m.k].due||s[m.k].due<=t).sort((a,b)=>((s[a.k]||{}).n||0)-((s[b.k]||{}).n||0))},
 item(m){return {k:m.k,fen:m.fen,ans:[m.m],mate:true,t:m.n,sub:m.l,head:m.e+' '+m.n,why:'Checkmate'}},
 open(){use('mates');const s=this.st(),q=this.queue();
  Sheet.open('The Mate Gallery',`<p class="note">Thirty named checkmates, each with a picture to hang it on. ${this.learned()} of ${MATES.length} learned. ${q.length} due today.</p><div class="mgal">${MATES.map((m,i)=>{const r=s[m.k]||{};return `<button type="button" class="mgc" data-i="${i}"><span class="mbadge" aria-hidden="true">${m.e}</span><b>${esc(m.n)}</b><small>${esc(m.l)}</small><em class="ust">${r.n?'Learned':r.miss?'Missed: due':'New'}</em></button>`}).join('')}</div>
<div class="row"><button type="button" class="btn" data-x="drill">${q.length?'Drill the ones due ('+q.length+')':'Drill them all again'}</button></div>`,b=>{b.onclick=e=>{const c=e.target.closest('.mgc'),x=e.target.closest('[data-x]');if(c){ac();Sheet.close();this.q=null;go('drill',{set:'mate',it:this.item(MATES[+c.dataset.i])})}else if(x){ac();Sheet.close();this.q=null;this.next()}}})},
 next(){if(!this.q||!this.q.length){this.q=this.queue().map(m=>m.k);if(!this.q.length)this.q=MATES.map(m=>m.k)}const k=this.q.shift(),m=MATES.find(x=>x.k===k);go('drill',{set:'mate',it:this.item(m)})},
 done(it,ok){const s=this.st(),r=s[it.k]||(s[it.k]={n:0});if(ok){r.n=Math.min(4,r.n+1);r.miss=0;r.due=addDays(today(),[1,3,7,30][r.n-1])}else{r.n=0;r.miss=1;r.due=addDays(today(),1)}saveST()}
};
// ---- Missed Shots: your own Lichess games, combed by the engine on this phone ----
const Missed={busy:false,
 kind(fen,u){const g=new Chess(fen),m=g.move(mvU(u));if(!m)return 'Other';if(m.san.includes('+'))return 'Checks';const gr=A.grid(g),hit=A.from(gr,m.to).filter(s=>gr[s]&&gr[s].color!==m.color&&PV[gr[s].type]>=3).length;if(hit>=2)return 'Forks';if(m.flags.includes('c'))return 'Captures';return 'Other'},
 open(){use('missed');const L=ST.missed||[],by={};L.forEach(x=>by[x.kind]=(by[x.kind]||0)+1);const mx=Math.max(1,...Object.values(by));
  Sheet.open('Missed Shots',`<p class="note">Reads your last rated games on Lichess and lets the engine on this phone look for shots you walked past. Each one becomes a puzzle from your own game.</p>
<label for="msu">Your Lichess name</label><div class="row"><input id="msu" value="${esc(S.luser||'')}" autocomplete="username" spellcheck="false"><button type="button" class="btn" data-x="scan">Look</button></div><div id="msout">${L.length?`<h3>${L.length} shots you walked past</h3>${Object.keys(by).map(k=>`<div class="wbar"><div class="wbl"><span>${k}</span><span>${by[k]}</span></div><div class="lbar"><i style="width:${100*by[k]/mx}%;background:var(--r)"></i></div></div>`).join('')}<div class="nums3"><div><b>${L.filter(x=>!x.ok).length}</b><span>to solve</span></div><div><b>${L.filter(x=>x.ok).length}</b><span>solved</span></div><div><b>${L.filter(x=>x.miss).length}</b><span>missed again</span></div></div><div class="row"><button type="button" class="btn" data-x="solve">Solve my missed shots</button></div>`:''}</div>`,b=>{
   b.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;ac();if(x.dataset.x==='solve'){Sheet.close();this.next()}else this.scan($('#msu',b).value.trim(),b)}})},
 async scan(u,b){if(!u){$('#msout',b).innerHTML='<p class="note">Type your Lichess name first.</p>';return}if(this.busy)return;this.busy=true;S.luser=u;saveS();const out=$('#msout',b);out.innerHTML='<p class="note">Fetching your games…</p>';
  const r=await Leaks.fetch(u);if(r.err){out.innerHTML=`<p class="note">${esc(r.err)}</p>`;this.busy=false;return}
  const lu=u.toLowerCase(),games=r.games.filter(g=>{const w=g.players&&g.players.white&&g.players.white.user,bk=g.players&&g.players.black&&g.players.black.user;return [w,bk].some(p=>p&&(p.name||p.id||'').toLowerCase()===lu)}).slice(0,12),found=[];let done=0;const total=games.length;
  for(const gm of games){const meW=((gm.players.white.user||{}).name||'').toLowerCase()===lu||((gm.players.white.user||{}).id||'')===lu,mv=gm.moves.split(' '),g=new Chess();
   for(let i=0;i<Math.min(mv.length,60);i++){const mine=(i%2===0)===meW,fen=g.fen(),m=g.move(mv[i]);if(!m)break;if(!mine||i<4)continue;if(!document.contains(out)){this.busy=false;return}
    const a=await Engine.run(fen,{ms:110,depth:10,group:'review',pri:1});if(!a||!a[0]||a[0].fb)continue;if(a[0].uci===uci(m))continue;const best=cpOf(a[0]);if(best<180)continue;
    const z=await Engine.run(g.fen(),{ms:90,depth:9,group:'review',pri:1});if(!z||!z[0])continue;const got=-cpOf(z[0]);if(best-got<220)continue;
    const bm=new Chess(fen).move(mvU(a[0].uci));if(!bm)continue;found.push({fen,best:a[0].uci,san:bm.san,played:m.san,cp:best,kind:this.kind(fen,a[0].uci),d:new Date(gm.createdAt||Date.now()).toISOString().slice(0,10),mv:Math.ceil((i+1)/2)})}
   done++;out.innerHTML=`<p class="note">Checked ${done} of ${total} games… ${found.length} shots so far.</p>`}
  const old=ST.missed||[];ST.missed=[...found.filter(f=>!old.some(o=>o.fen===f.fen)),...old].slice(0,80);saveST();this.busy=false;toast(found.length?`${found.length} missed shots saved as puzzles.`:'No missed shots in those games. Well played.',4000);if(Sheet.isOpen())this.open()},
 item(x){return {k:x.fen,fen:x.fen,ans:[x.san],cp:x.cp,t:`Game of ${x.d}, move ${x.mv}`,sub:`You played ${x.played}. Something wins more.`,head:x.kind}},
 next(){const L=(ST.missed||[]).filter(x=>!x.ok);if(!L.length){toast('No missed shots waiting. Look at more games.');this.open();return}const x=L[Math.floor(Math.random()*L.length)];go('drill',{set:'missed',it:this.item(x)})},
 done(it,ok){const x=(ST.missed||[]).find(y=>y.fen===it.fen);if(x){if(ok)x.ok=1;else x.miss=(x.miss||0)+1;saveST()}}
};
// ---- the Three Looks and the Loose Piece Radar ----
const Looks={
 me(){return M===Modes.play?Modes.play.me:M===Modes.friend&&Modes.friend.t?Modes.friend.t.me:M===Modes.live?Modes.live.me:null},
 calc(g,me){const ms=g.moves({verbose:true}),gr=A.grid(g),op=me==='w'?'b':'w';const checks=ms.filter(m=>m.san.includes('+')).map(m=>m.san);
  const caps=ms.filter(m=>(m.flags.includes('c')||m.flags.includes('e'))&&gr[m.to]&&(PV[gr[m.to].type]>PV[m.piece]||!A.by(gr,m.to,op).length)).map(m=>m.san);
  const thr=[];for(const s in gr){const p=gr[s];if(p.color!==me||p.type==='k')continue;const at=A.by(gr,s,op);if(!at.length)continue;const def=A.by(gr,s,me).length,low=Math.min(...at.map(a=>PV[gr[a].type]));if(!def||low<PV[p.type])thr.push(NAME[p.type]+' on '+s)}
  return {checks:[...new Set(checks)].slice(0,4),caps:[...new Set(caps)].slice(0,4),thr}},
 paint(){const el=$('#looks');const me=this.me();if(!S.looks||!me||!el||!G||G.game_over()||G.turn()!==me||Board.locked&&M!==Modes.live){if(el)el.hidden=true;return}
  const r=this.calc(G,me),row=(ok,lab,txt)=>`<li><span class="lk ${ok?'ok':'no'}" aria-hidden="true">${ok?'✓':'!'}</span><b>${lab}:</b> ${esc(txt)}</li>`;
  el.innerHTML=`<b>Before you move</b><ul>${row(!r.checks.length,'Checks',r.checks.length?'you can give '+r.checks.join(', '):'none for you')}${row(!r.caps.length,'Captures',r.caps.length?'you can win '+r.caps.join(', '):'nothing free to take')}${row(!r.thr.length,'Threats',r.thr.length?'your '+r.thr.join(', ')+(r.thr.length>1?' are':' is')+' in danger':'nothing of yours is hanging')}</ul>`;el.hidden=false},
 loose(g){const gr=A.grid(g),out={w:[],b:[]};for(const s in gr){const p=gr[s];if(p.type==='k'||p.type==='p')continue;if(!A.by(gr,s,p.color).length)out[p.color].push(s)}return out},
 radar(){if(!S.radar||XR||!M||![Modes.play,Modes.friend,Modes.explore,Modes.live,Modes.score].includes(M)||!G)return;const l=this.loose(G),me=this.me()||'w',map={};l[me].forEach(s=>map[s]='rgba(242,184,48,.55)');l[me==='w'?'b':'w'].forEach(s=>map[s]='rgba(220,60,50,.42)');Board.heat(map)},
 quiz(){use('radar');const l=this.loose(G),n=l.w.length+l.b.length;Sheet.open('Loose Piece Radar',`<p class="note">Loose pieces drop off: a piece nobody guards is where forks and pins land. Count every unguarded piece on the board, both colours, kings and pawns left out.</p><div class="chips" id="rq">${[0,1,2,3,4,5,6].map(k=>`<button type="button" class="chip" data-n="${k}">${k}${k===6?'+':''}</button>`).join('')}</div><p class="note" id="rqa"></p>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-n]');if(!x)return;const k=+x.dataset.n,ok=k===Math.min(6,n),R=ST.radar=ST.radar||{right:0,n:0};R.n++;if(ok)R.right++;saveST();
   $('#rqa',b).innerHTML=`<b>${ok?'Right.':'Not quite.'}</b> ${n} unguarded: ${[...l.w,...l.b].join(', ')||'none'}. You have called ${R.right} of ${R.n} right.`;const map={};l.w.forEach(s=>map[s]='rgba(242,184,48,.55)');l.b.forEach(s=>map[s]='rgba(220,60,50,.42)');Board.heat(map)}})}
};

// ===== Set B, make it stick: draw your own picture, comic strips, teach it back, pawn skeletons, night watch =====
// your own picture and voice replace ours for that lesson
const STK='🚗 🥫 🧱 🐉 🔥 👑 ⚔️ 🎩 🧲 🎯 🍳 ➕ 🐴 🏰 💣 🪓 🧨 🎪 🦁 🐍 🦅 🐟 🍰 🍕 🎈 🚀 ⚓ 🔔 💎 🕰️ 🧀 🍌 🐸 👻 🎺 🌋'.split(' ');
{const g0=Mn.get.bind(Mn);Mn.get=function(key){const m=g0(key),o=(ST.myMn||{})[key];return m&&o?Object.assign({},m,{l:o.l||m.l,p:o.p&&o.p.length?o.p:m.p,x:o.x||m.x}):m}}
{const u0=Reader.url.bind(Reader);Reader.url=function(key){const r=LS.get('myrec',{})[key];return r||u0(key)}}
const Draw={
 key(){if(M&&M.id){const k=M===Modes.lesson?'o':M===Modes.plan?'p':M===Modes.ending?'e':null;if(k)return k+'-'+M.id}return 'o-'+(LS.get('last-o',null)||nextId('o'))},
 open(key){use('draw');key=key||this.key();const it=Mn.item(key),cur=Mn.get(key)||{l:'',p:[]},o=(ST.myMn||{})[key]||{};let pick=(o.p&&o.p.length?o.p:[]).slice();const rec=LS.get('myrec',{})[key];
  const render=b=>{const my=ST.myMn=ST.myMn||{},keep=my[key];my[key]={l:$('#dwl',b)?$('#dwl',b).value:(o.l||''),p:pick};$('#dwst',b).innerHTML=Mn.html(key);if(keep)my[key]=keep;else delete my[key];$$('.stk',b).forEach(s=>s.setAttribute('aria-pressed',String(pick.includes(s.dataset.e))))};
  Sheet.open('Draw your own',`<p class="note"><b>${esc(it?it.t:'This lesson')}</b>. The picture you make yourself sticks best. Choose up to three stickers, write your own silly sentence, and record it in your own voice if you like.</p><div id="dwst"></div>
<label for="dwl">Your sentence</label><textarea id="dwl" rows="3">${esc(o.l||cur.l||'')}</textarea>
<h3>Stickers · tap up to three</h3><div class="stks">${STK.map(e=>`<button type="button" class="stk" data-e="${e}" aria-label="Sticker ${e}" aria-pressed="false">${e}</button>`).join('')}</div>
<div class="row"><button type="button" class="btn plain" data-x="rec">${ic('mic')} ${rec?'Record again':'Record my voice'}</button>${rec?`<button type="button" class="btn plain" data-x="play">${ic('play')} Play mine</button>`:''}<button type="button" class="btn" data-x="save">${ic('check')} Save</button></div>${o.l||rec?`<div class="row"><button type="button" class="btn plain" data-x="reset">Go back to the app's picture</button></div>`:''}<p class="note">Your picture replaces ours on this lesson, on this device.</p>`,b=>{render(b);
   b.onclick=async e=>{const s=e.target.closest('.stk'),x=e.target.closest('[data-x]');if(s){const v=s.dataset.e;pick=pick.includes(v)?pick.filter(z=>z!==v):[...pick,v].slice(-3);render(b);return}if(!x)return;ac();const a=x.dataset.x;
    if(a==='save'){const l=$('#dwl',b).value.trim();(ST.myMn=ST.myMn||{})[key]={l,p:pick};saveST();toast('Saved. Your picture opens this lesson from now on.');Sheet.close()}
    else if(a==='reset'){if(ST.myMn)delete ST.myMn[key];const r=LS.get('myrec',{});delete r[key];LS.set('myrec',r);saveST();toast('The app\'s picture is back.');Sheet.close()}
    else if(a==='play')Reader.one('mn-'+key);
    else if(a==='rec'){const url=await Rec.take(x,12);if(url){const r=LS.get('myrec',{});r['mn-'+key]=url;try{LS.set('myrec',r);toast('Recorded. It plays when the lesson opens.')}catch(err){toast('There is no room left to keep that recording.')}}}}})}
};
// a short voice recording, kept on the device as a data address
const Rec={on:null,
 async take(btn,secs){if(this.on){this.on.stop();return null}if(!navigator.mediaDevices||!window.MediaRecorder){toast('Recording is not available in this browser.');return null}
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('The microphone was not allowed.');return null}
  return new Promise(res=>{const ch=[],mr=new MediaRecorder(st);this.on=mr;const lab=btn.innerHTML;btn.innerHTML=ic('stop')+' Stop';mr.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
   mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());this.on=null;btn.innerHTML=lab;const bl=new Blob(ch,{type:mr.mimeType||'audio/webm'});const fr=new FileReader();fr.onload=()=>res(fr.result);fr.onerror=()=>res(null);fr.readAsDataURL(bl)};
   mr.start();setTimeout(()=>{if(mr.state==='recording')mr.stop()},secs*1000)})}
};
// ---- Comic Strip: one opening, six panels in order ----
const Comic={
 panels(id){const it=DATA.openings.items[id],g=new Chess(),out=[];let prev=null;for(let i=0;i<Math.min(12,it.m.length);i+=2){const fen=g.fen(),m1=g.move(it.m[i]);if(!m1)break;const e1=explain(fen,m1,prev);prev=m1;let m2=null,e2=null;if(it.m[i+1]){const f2=g.fen();m2=g.move(it.m[i+1]);if(m2){e2=explain(f2,m2,m1);prev=m2}}
   const key=(it.s==='b'&&m2)?m2:m1,ex=(it.s==='b'&&m2)?e2:e1;out.push({n:i/2+1,label:`${i/2+1}. ${m1.san}${m2?' '+m2.san:''}`,pc:key.piece,c:key.color,cap:(ex&&ex.text)||moveWords(key)+'.',ms:[m1,m2].filter(Boolean)})}return out},
 html(id){const P=this.panels(id),mn=Mn.get('o-'+id),bg=['#f2b830','#7fc8a9','#8fb8ed','#e7a6c0','#f08a5d','#f2b830'];
  return `<div class="cstrip">${P.map((p,i)=>`<div class="cpan" style="background:${bg[i%6]}"><b class="cmv">${esc(p.label)}</b><div class="cart" aria-hidden="true">${i===P.length-1&&mn&&mn.p?Mn.badge('o-'+id):`<svg class="mact ${p.c}" viewBox="0 0 100 100"><use href="#c-${p.pc}"/></svg>`}${i===P.length-1&&mn&&mn.x?`<em class="cfx">${esc(mn.x)}</em>`:''}</div><p>${esc(p.cap)}</p></div>`).join('')}</div>`},
 open(id){use('comic');id=id||(M===Modes.lesson&&M.id)||LS.get('last-o',null)||'italian';const it=DATA.openings.items[id];const ids=ORD.o();
  Sheet.open('Comic Strip',`<p class="note"><b>${esc(it.t)}</b>. One opening, up to six panels, in order. Each panel cues the next move.</p>${this.html(id)}<div class="row"><button type="button" class="btn plain" data-x="read">${ic('speaker')} Read it to me</button><button type="button" class="btn" data-x="play">${ic('play')} Play it</button></div><div class="row"><button type="button" class="btn plain" data-x="prev">${ic('prev')} Previous</button><button type="button" class="btn plain" data-x="next">Next opening ${ic('next')}</button><button type="button" class="btn plain" data-x="print">Print</button></div>`,b=>{
   b.onclick=async e=>{const x=e.target.closest('[data-x]');if(!x)return;ac();const a=x.dataset.x;
    if(a==='read'){const P=this.panels(id);for(const p of P)for(const m of p.ms){await Voice.say(moveKeys(m),true)}}
    else if(a==='play'){Sheet.close();go('lesson',{id})}else if(a==='print')printHTML(it.t,this.html(id))
    else{const i=ids.indexOf(id);this.open(ids[(i+(a==='next'?1:ids.length-1))%ids.length])}}})}
};
// ---- Teach It Back: say why a move is played ----
const Teach={
 pool(){if(this.P)return this.P;const out=[];for(const id in DATA.openings.items){const it=DATA.openings.items[id],g=new Chess();let prev=null;it.m.forEach((s,i)=>{const fen=g.fen(),m=g.move(s);if(!m)return;const ex=explain(fen,m,prev);prev=m;if(ex.text&&i>=1)out.push({id,i,fen,san:m.san,c:m.color,text:ex.text,mine:m.color===it.s})})}return this.P=out},
 ask(id){const P=this.pool(),mine=P.filter(p=>p.id===id&&p.mine&&p.text.length>12);const q=mine.length?mine[Math.floor(Math.random()*mine.length)]:P[Math.floor(Math.random()*P.length)];
  const wrong=[];let n=0;while(wrong.length<2&&n++<200){const o=P[Math.floor(Math.random()*P.length)];if(o.text!==q.text&&!wrong.includes(o.text)&&o.text.split(' ')[0]!==q.text.split(' ')[0])wrong.push(o.text)}
  return {q,opts:[q.text,...wrong].sort(()=>Math.random()-.5)}},
 open(id){use('teach');id=id||(M===Modes.lesson&&M.id)||LS.get('last-o',null)||'italian';const it=DATA.openings.items[id],T=ST.teach=ST.teach||{},r=T[id]||(T[id]={right:0,n:0});const Q=this.ask(id),g=new Chess(Q.q.fen),mv=g.move(Q.q.san);
  Sheet.open('Teach It Back',`<div class="tbq">${Cards.dia(Q.q.fen,it.s==='b')}<div><p class="tbub">Master, why do we play ${esc(moveWords(mv).toLowerCase())}?</p><small>${esc(it.t)} · your apprentice asks</small></div></div><h3>Pick the real reason</h3><div id="tbo">${Q.opts.map((t,i)=>`<button type="button" class="item tbo" data-i="${i}"><span>${esc(t)}</span></button>`).join('')}</div><p class="note" id="tba"></p>
<div class="row"><button type="button" class="btn plain" data-x="rec">${ic('mic')} Explain it in my own words</button><button type="button" class="btn" data-x="next">Next question</button></div><p class="note">Right so far on this opening: ${r.right} of ${r.n}.</p>`,b=>{let done=false;
   b.onclick=async e=>{const o=e.target.closest('.tbo'),x=e.target.closest('[data-x]');if(o&&!done){done=true;const ok=Q.opts[+o.dataset.i]===Q.q.text;r.n++;if(ok)r.right++;saveST();o.classList.add(ok?'right':'wrong');$$('.tbo',b).forEach(z=>{if(Q.opts[+z.dataset.i]===Q.q.text)z.classList.add('right')});$('#tba',b).innerHTML=`<b>${ok?'Yes.':'Not that one.'}</b> ${esc(Q.q.text)}`;ok?SFX.pop():SFX.bad();return}
    if(!x)return;ac();if(x.dataset.x==='next')this.open(id);else{const u=await Rec.take(x,20);if(u){const a=new Audio(u);a.play().catch(()=>{});toast('Here is your explanation. Did it say why?')}}}})}
};
// ---- Pawn Skeletons ----
const Skel={
 open(k){use('skel');const s=SKEL.find(x=>x.k===k)||SKEL[0],R=ST.skel=ST.skel||{},n=SKEL.filter(x=>R[x.k]).length;
  Sheet.open('Pawn Skeletons',`<p class="note">Twelve pawn shapes that tell both players the plan. You can name ${n} of 12.</p><div class="chips">${SKEL.map(x=>`<button type="button" class="chip" data-k="${x.k}" aria-pressed="${x.k===s.k}">${x.e} ${esc(x.n)}</button>`).join('')}</div>
<div class="skb">${Cards.dia(s.fen)}<div><h3>${s.e} ${esc(s.n)}</h3><p>${/^(White|Black|Both|With|Against)/.test(s.w)&&s.w.includes(':')?'':'<b>White:</b> '}${esc(s.w)}</p><p>${/^(White|Black|Both|With|Against)/.test(s.b)&&s.b.includes(':')?'':'<b>Black:</b> '}${esc(s.b)}</p></div></div>${s.ops.length?`<h3>Openings that reach it</h3><div class="chips">${s.ops.map(id=>`<button type="button" class="chip" data-o="${id}">${esc(DATA.openings.items[id].t)}</button>`).join('')}</div>`:''}<div class="row"><button type="button" class="btn" data-x="test">Test me</button></div>`,b=>{
   b.onclick=e=>{const c=e.target.closest('[data-k]'),o=e.target.closest('[data-o]'),x=e.target.closest('[data-x]');if(c){ac();this.open(c.dataset.k)}else if(o){ac();Sheet.close();go('lesson',{id:o.dataset.o})}else if(x){ac();this.test()}}})},
 test(){const s=SKEL[Math.floor(Math.random()*SKEL.length)],opts=[s,...SKEL.filter(x=>x!==s).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
  Sheet.open('Name the skeleton',`<div class="skb">${Cards.dia(s.fen)}<div><p class="note">Only the pawns are left. What is this shape called?</p></div></div><div id="sko">${opts.map(o=>`<button type="button" class="item tbo" data-k="${o.k}"><span>${o.e} ${esc(o.n)}</span></button>`).join('')}</div><p class="note" id="ska"></p><div class="row"><button type="button" class="btn" data-x="again">Another</button><button type="button" class="btn plain" data-x="list">All twelve</button></div>`,b=>{let done=false;
   b.onclick=e=>{const o=e.target.closest('[data-k]'),x=e.target.closest('[data-x]');if(o&&!done){done=true;const ok=o.dataset.k===s.k;if(ok){(ST.skel=ST.skel||{})[s.k]=1;saveST();SFX.pop()}else SFX.bad();o.classList.add(ok?'right':'wrong');$$('.tbo',b).forEach(z=>{if(z.dataset.k===s.k)z.classList.add('right')});$('#ska',b).innerHTML=`<b>${ok?'Right.':'It is '+esc(s.n)+'.'}</b> ${esc(s.w)}`;return}if(x){ac();x.dataset.x==='again'?this.test():this.open(s.k)}}})}
};
// ---- Night Watch: what you learned today, again before bed; a short test the next morning ----
{const md=markDone;markDone=function(k,id,clean){md(k,id,clean);const L=ST.learn=ST.learn||{},t=today(),a=L[t]||(L[t]=[]);if(!a.includes(k+'-'+id))a.push(k+'-'+id);for(const d in L)if(d<addDays(t,-21))delete L[d];saveST();if(typeof Daily!=='undefined')Daily.step(k,id)}}
const Night={
 three(d){const L=(ST.learn||{})[d||today()]||[];let out=L.slice(-3);if(out.length<3)dueList().slice(0,3-out.length).forEach(id=>{if(!out.includes('o-'+id))out.push('o-'+id)});return out.filter(k=>Mn.item(k)).slice(0,3)},
 panel(){const el=$('#nightp');if(!el)return;const h=new Date().getHours(),t=today(),y=addDays(t,-1),N=ST.night||{};let html='';
  if(S.night!==false&&(h>=22||h<2||(h===21&&new Date().getMinutes()>=30))&&!N[t]&&this.three().length)html=`<div class="nsky"><b>Tonight's three</b></div><p class="note">Two minutes before bed. Sleep soon after study helps it stay.</p><div class="row"><button type="button" class="btn" data-n="eve">Start tonight's two minutes</button></div>`;
  else if(S.morning!==false&&h>=5&&h<12&&N[y]&&!(ST.morn||{})[t])html=`<h2>Morning test</h2><p class="note">Three pictures from last night. Name each lesson.</p><div class="row"><button type="button" class="btn" data-n="morn">Take the morning test</button></div>`;
  el.innerHTML=html;el.hidden=!html;el.onclick=e=>{const x=e.target.closest('[data-n]');if(!x)return;ac();x.dataset.n==='eve'?this.evening():this.morning()}},
 open(){use('night');const k3=this.three();Sheet.open('Night Watch',`<p class="note">After 9:30 in the evening the Story page offers two minutes on what you learned today. The next morning it asks you to name each one. Recall is better after a night's sleep than after the same hours awake.</p>${k3.length?`<h3>Tonight's three</h3><ul class="list">${k3.map(k=>{const it=Mn.item(k);return `<li><div class="item">${Mn.badge(k)}<span><b>${esc(it.t)}</b><small>${esc((Mn.get(k)||{}).l||'')}</small></span></div></li>`}).join('')}</ul>`:'<p class="note">Nothing learned today yet. Finish a lesson first.</p>'}
<button type="button" class="sw" data-sw2="night" aria-pressed="${S.night!==false}">Evening card on the Story page</button><button type="button" class="sw" data-sw2="morning" aria-pressed="${S.morning!==false}">Morning test on the Story page</button><p class="note">Morning tests passed: ${(ST.mornOk||0)} of ${(ST.mornN||0)}. There is no alarm: the card is there when you open the app.</p><div class="row"><button type="button" class="btn" data-x="eve"${k3.length?'':' disabled'}>Start tonight's two minutes</button></div>`,b=>{
   b.onclick=e=>{const s=e.target.closest('[data-sw2]'),x=e.target.closest('[data-x]');if(s){const k=s.dataset.sw2;S[k]=S[k]===false;saveS();s.setAttribute('aria-pressed',String(S[k]!==false));this.panel()}else if(x){ac();this.evening()}}})},
 async evening(){const k3=this.three();if(!k3.length){toast('Finish a lesson first.');return}let i=0;const show=()=>{const k=k3[i],it=Mn.item(k),mn=Mn.get(k);
   Sheet.open(`Tonight · ${i+1} of ${k3.length}`,`${Mn.html(k)}<h3>${esc(it.t)}</h3><p class="mline" data-say="mn-${k}">${esc(mn?mn.l:'')}</p><p class="note">${esc(it.idea||'')}</p><div class="row"><button type="button" class="btn" data-x="n">${i<k3.length-1?'Next':'Goodnight'}</button></div>`,b=>{if(Reader.has('mn-'+k)&&S.sound)Reader.one('mn-'+k);b.onclick=e=>{if(!e.target.closest('[data-x]'))return;ac();i++;if(i<k3.length)show();else{(ST.night=ST.night||{})[today()]=k3;saveST();Sheet.close();toast('Goodnight. The morning test is on the Story page tomorrow.',4500);this.panel()}}})};show()},
 morning(){const y=addDays(today(),-1),k3=((ST.night||{})[y]||[]).filter(k=>Mn.item(k));if(!k3.length){toast('No evening card was done last night.');return}let i=0,ok=0;
  const all=[...ORD.o().map(x=>'o-'+x),...ORD.p().map(x=>'p-'+x),...ORD.e().map(x=>'e-'+x)];
  const ask=()=>{const k=k3[i],opts=[k,...all.filter(z=>z!==k).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
   Sheet.open(`Morning test · ${i+1} of ${k3.length}`,`${Mn.html(k,{nofx:true})}<p class="note"><b>Which lesson hangs here?</b></p><div>${opts.map(o=>`<button type="button" class="item tbo" data-k="${o}"><span>${esc(Mn.item(o).t)}</span></button>`).join('')}</div><p class="note" id="mta"></p>`,b=>{let done=false;b.onclick=e=>{const o=e.target.closest('[data-k]');if(!o||done)return;done=true;const r=o.dataset.k===k;if(r){ok++;SFX.pop()}else SFX.bad();o.classList.add(r?'right':'wrong');$$('.tbo',b).forEach(z=>{if(z.dataset.k===k)z.classList.add('right')});
    later(()=>{i++;if(i<k3.length)ask();else{(ST.morn=ST.morn||{})[today()]=ok;ST.mornN=(ST.mornN||0)+1;if(ok===k3.length)ST.mornOk=(ST.mornOk||0)+1;saveST();Sheet.close();toast(`${ok} of ${k3.length} this morning.`,3500);this.panel()}},1300)}})};ask()}
};

// ===== Set C, win the game: the game plan card, won and lost positions to play out, the clock coach, scouting a rival =====
const Plan={
 st(){return ST.plan||null},
 ops(side){return Object.keys(DATA.openings.items).filter(id=>DATA.openings.items[id].s===side).sort((a,b)=>DATA.openings.items[a].t<DATA.openings.items[b].t?-1:1)},
 name(id){const it=DATA.openings.items[id];return it?it.t:'—'},
 card(p){return `<div class="pcrd"><b>Today's openings</b><p><span class="if">IF</span> I have White → <b>${esc(this.name(p.w))}</b></p><p><span class="if">IF</span> they open e4 → <b>${esc(this.name(p.e4))}</b></p><p><span class="if">IF</span> they open d4 → <b>${esc(this.name(p.d4))}</b></p><b>Three promises</b><ol>${p.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`},
 open(){use('plancard');const p=ST.plan||{w:'london',e4:'caro-classical',d4:'kings-indian',p:['Castle before move 10.','Three looks before every move.','Half my clock left at move 20.'],log:[]};const sel=(id,side,v)=>`<select id="${id}">${this.ops(side).map(o=>`<option value="${o}"${o===v?' selected':''}>${esc(this.name(o))}</option>`).join('')}</select>`;const log=p.log||[],kept=log.filter(x=>x.k==='yes').length;
  Sheet.open('Game Plan Card',`<p class="note">Decide before you sit down. The card shows before each game, and after it you say whether you kept your promises. If-then plans like these are one of the best-tested ways to turn an intention into a habit.</p>
<label for="pw">IF I have White</label>${sel('pw','w',p.w)}<label for="pe">IF they open e4</label>${sel('pe','b',p.e4)}<label for="pd">IF they open d4</label>${sel('pd','b',p.d4)}<h3>Three promises</h3>${p.p.map((x,i)=>`<input id="pp${i}" value="${esc(x)}" aria-label="Promise ${i+1}">`).join('')}
<button type="button" class="sw" data-sw2="plancard" aria-pressed="${S.plancard!==false}">Show the card before each game</button>${log.length?`<p class="note">Games on plan: ${kept} of ${log.length}.</p>`:''}<div class="row"><button type="button" class="btn" data-x="save">${ic('check')} Save my card</button><button type="button" class="btn plain" data-x="play">${ic('play')} I am ready: new game</button></div>`,b=>{
   const save=()=>{ST.plan={w:$('#pw',b).value,e4:$('#pe',b).value,d4:$('#pd',b).value,p:[0,1,2].map(i=>$('#pp'+i,b).value.trim()||p.p[i]),log};saveST()};
   b.onclick=e=>{const s=e.target.closest('[data-sw2]'),x=e.target.closest('[data-x]');if(s){S.plancard=S.plancard===false;saveS();s.setAttribute('aria-pressed',String(S.plancard!==false));return}if(!x)return;ac();save();if(x.dataset.x==='play'){Sheet.close();UI.newGame()}else toast('Card saved. It shows before your next game.')}})},
 before(){const p=this.st();if(!p||S.plancard===false)return;Sheet.open('Your game plan',this.card(p)+`<div class="row"><button type="button" class="btn" data-x="go">${ic('play')} I am ready</button></div>`,b=>{const tm=setTimeout(()=>{if(document.contains(b)&&$('#sttl').textContent==='Your game plan')Sheet.close()},20000);b.onclick=e=>{if(e.target.closest('[data-x]')){clearTimeout(tm);Sheet.close()}}},{low:true})}
};
// ---- after a game: did you keep the plan, and the three questions ----
const After={Q:[['plan','Where did I leave my plan?',['In the opening','In the middlegame','In the ending','I kept to it']],['turn','What was the turning point?',['A blunder','A shot I missed','Time trouble','Their good move','No turning point']],['next','What will I do next time?',['Castle sooner','Three looks','Watch loose pieces','Use my clock','Stick to my openings','Trade when ahead']]],
 open(info){if(S.q3===false&&!(ST.plan&&S.plancard!==false))return;const P=ST.plan&&S.plancard!==false?ST.plan:null,ans={};
  Sheet.open('After the game',`<p class="note">${esc(info||'Game over.')} Thirty seconds now saves the same mistake next week.</p>${P?`<h3>Did you keep your plan?</h3><div class="chips" data-q="kept">${['Yes','Partly','No'].map(v=>`<button type="button" class="chip" data-v="${v}">${v}</button>`).join('')}</div>`:''}
${S.q3===false?'':this.Q.map(q=>`<h3>${q[1]}</h3><div class="chips" data-q="${q[0]}">${q[2].map(v=>`<button type="button" class="chip" data-v="${v}">${v}</button>`).join('')}</div>`).join('')+'<label for="q3t">Anything else (optional)</label><textarea id="q3t" rows="2"></textarea>'}
<div class="row"><button type="button" class="btn plain" data-x="skip">Skip</button><button type="button" class="btn" data-x="save">${ic('check')} Save${P?' to my plan card':''}</button></div><div id="q3sum">${this.sum()}</div>`,b=>{
   b.onclick=e=>{const c=e.target.closest('[data-v]'),x=e.target.closest('[data-x]');if(c){const q=c.parentNode.dataset.q;ans[q]=c.dataset.v;$$('[data-v]',c.parentNode).forEach(z=>z.setAttribute('aria-pressed',String(z===c)));return}if(!x)return;ac();
    if(x.dataset.x==='save'){if(P&&ans.kept)(P.log=P.log||[]).push({d:today(),k:ans.kept.toLowerCase()});if(S.q3!==false&&(ans.plan||ans.turn||ans.next)){const L=ST.q3=ST.q3||[];L.unshift({d:today(),a:ans,t:$('#q3t',b)?$('#q3t',b).value.trim():''});ST.q3=L.slice(0,40);if(P&&ans.next&&!P.p.some(z=>z.startsWith(ans.next)))P.p[2]=ans.next+'.'}saveST();toast('Saved.')}Sheet.close()}})},
 sum(){const L=(ST.q3||[]).slice(0,10),c={};L.forEach(x=>{['plan','turn','next'].forEach(k=>{const v=x.a[k];if(v&&v!=='I kept to it'&&v!=='No turning point')c[v]=(c[v]||0)+1})});const ks=Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,5);return ks.length?`<h3>What your last ${L.length} answers say</h3><div class="chips">${ks.map(k=>`<span class="chip on">${esc(k)} ×${c[k]}</span>`).join('')}</div>`:''}
};
// ---- Win the Won Game and Hold the Fort: play them out against the full engine ----
const Drills={
 list(t){const base=t==='won'?MORE.won:MORE.hold;return t==='won'?[...(ST.wonmine||[]).slice(0,3).map((x,i)=>({k:'mine'+i,n:'From your game of '+x.d,fen:x.fen,tip:'You were winning here and it slipped. Finish it this time.'})),...base]:base},
 open(t,k){t=t||'won';use(t==='won'?'wonwon':'fort');const L=this.list(t),it=L.find(x=>x.k===k)||L[0],R=(ST.drills||{})[t]||{},ok=Object.values(R).reduce((a,r)=>a+(r.ok||0),0),n=Object.values(R).reduce((a,r)=>a+(r.n||0),0),me=new Chess(it.fen).turn();
  Sheet.open(t==='won'?'Win the Won Game':'Hold the Fort',`<p class="note">${t==='won'?'You are ahead. The engine plays at full strength. Prove it.':'You are worse. Hold for twenty moves, or draw, and it counts as a win.'}</p><div class="chips">${L.map(x=>`<button type="button" class="chip" data-k="${x.k}" aria-pressed="${x.k===it.k}">${esc(x.n)}</button>`).join('')}</div>
<div class="skb">${Cards.dia(it.fen,me==='b')}<div><h3>${esc(it.n)}</h3><p>${sideName(me)} to play: that is you.</p><p><b>Rule for today:</b> ${esc(it.tip)}</p></div></div><p class="note">${t==='won'?'Won positions converted':'Forts held'}: ${ok} of ${n}.</p><div class="row"><button type="button" class="btn plain" data-x="swap">${t==='won'?'Hold the Fort instead':'Win the Won Game instead'}</button><button type="button" class="btn" data-x="go">${ic(t==='won'?'play':'check')} ${t==='won'?'Play it out':'Defend'}</button></div>`,b=>{
   b.onclick=e=>{const c=e.target.closest('[data-k]'),x=e.target.closest('[data-x]');if(c){ac();this.open(t,c.dataset.k)}else if(x){ac();if(x.dataset.x==='swap')this.open(t==='won'?'hold':'won');else{Sheet.close();go('play',{fen:it.fen,drill:{t,k:it.k,n:it.n}})}}}})},
 result(d,won,drawn,held){const R=(ST.drills=ST.drills||{})[d.t]||(ST.drills[d.t]={}),r=R[d.k]||(R[d.k]={n:0,ok:0});r.n++;const ok=d.t==='won'?won:(won||drawn||held);if(ok)r.ok++;saveST();
  later(()=>Sheet.open(ok?(d.t==='won'?'Converted':'Fort held'):'Not this time',`<p class="note">${ok?(d.t==='won'?'You turned the extra material into a win.':'You held. That half point is earned.'):(d.t==='won'?'It slipped away. Try again, and trade pieces sooner.':'The fort fell. Try the idea first, then defend again.')}</p><div class="row"><button type="button" class="btn" data-x="again">Try again</button><button type="button" class="btn plain" data-x="list">Choose another</button></div>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;ac();if(x.dataset.x==='again'){Sheet.close();const it=this.list(d.t).find(z=>z.k===d.k);if(it)go('play',{fen:it.fen,drill:d})}else this.open(d.t)}}),1500)}
};
// ---- Clock Coach ----
const Clock={
 budget(n){return n<10?.2*n/10:n<30?.2+.55*(n-10)/20:Math.min(1,.75+.25*(n-30)/30)},
 pace(){const el=$('#pace'),P=Modes.play;if(!el)return;if(S.pace===false||M!==P||!P.time||!P.on){el.hidden=true;return}const i=P.me==='w'?0:1,base=P.base||P.time[i],left=P.time[i]/base,n=Math.ceil(G.history().length/2),want=1-this.budget(n);el.hidden=false;
  el.innerHTML=`<i style="width:${Math.max(2,left*100)}%;background:${left>=want-.05?'var(--g)':left>=want-.15?'var(--y)':'var(--r)'}"></i><b style="left:${want*100}%"></b><span>${left>=want-.05?'On pace':'Behind the pace'}</span>`},
 open(){use('clock');const L=ST.clk||[],g=L[0];let chart='';if(g){const sp=g.spent,mx=Math.max(1,...sp),W=316;chart=`<svg role="img" aria-label="Seconds spent on each of your moves" viewBox="0 0 ${W} 84" preserveAspectRatio="none" class="clkc"><path d="M0 72.5h${W}" stroke="#140c08" stroke-width="1.5"/>${sp.map((s,i)=>{const h=Math.max(1,66*s/mx),w=W/sp.length;return `<rect x="${(i*w+1).toFixed(1)}" y="${(72-h).toFixed(1)}" width="${Math.max(1,w-2).toFixed(1)}" height="${h.toFixed(1)}" fill="${s===mx?'#8f2b25':'#b9831f'}"/>`}).join('')}</svg>`}
  const lost=L.filter(x=>x.lost).length,left20=L.filter(x=>x.left20!=null),avg=left20.length?left20.reduce((a,x)=>a+x.left20,0)/left20.length:null,long=L.length?Math.max(...L.map(x=>Math.max(0,...x.spent))):null;
  Sheet.open('Clock Coach',`<p class="note">Where your minutes went, move by move, in games with a clock.</p>${g?`<h3>Last game · ${Math.round(g.base/60)} minutes each</h3>${chart}<p class="note">Your longest think: <b>${fmtT(Math.max(...g.spent))}</b>. ${g.left20!=null?`At move 20 you had <b>${fmtT(g.left20)}</b> left.`:''}${g.lost?' <b>You lost on time.</b>':''}</p>`:'<p class="note">Play a game with a clock and your minutes show up here.</p>'}
<h3>A fair budget</h3><div class="bud"><span style="width:20%">Opening 20%</span><span style="width:55%">Middlegame 55%</span><span style="width:25%">Ending 25%</span></div><button type="button" class="sw" data-sw2="pace" aria-pressed="${S.pace!==false}">Pace bar under my clock</button>
${L.length?`<h3>Your last ${L.length} timed games</h3><div class="nums3"><div><b>${lost}</b><span>lost on time</span></div><div><b>${avg!=null?fmtT(avg):'–'}</b><span>left at move 20</span></div><div><b>${long!=null?fmtT(long):'–'}</b><span>longest think</span></div></div>`:''}<div class="row"><button type="button" class="btn" data-x="play">${ic('clock')} Play with the pace bar</button></div>`,b=>{
   b.onclick=e=>{const s=e.target.closest('[data-sw2]'),x=e.target.closest('[data-x]');if(s){S.pace=S.pace===false;saveS();s.setAttribute('aria-pressed',String(S.pace!==false));return}if(x){ac();Sheet.close();if(!Modes.play.cfg.clock){Modes.play.cfg.clock=10;LS.set('play',Modes.play.cfg)}UI.newGame()}}})}
};
// hooks into the game against the computer
{const P=Modes.play,en=P.enter.bind(P),af=P.after.bind(P),fi=P.finish.bind(P),lv=P.leave.bind(P);
 P.enter=function(a,t){this.drill=a.drill||null;this.myN=0;this.spent={w:[],b:[]};if(this.drill){this.keep=Object.assign({},this.cfg);this.cfg.vs='cpu';this.cfg.level=7;this.reg=null}
  en(a,t);if(this.drill){LS.set('play',this.keep);setHead(this.drill.t==='won'?'Win the Won Game':'Hold the Fort',this.drill.n);coach(this.drill.t==='won'?'Prove it':'Hold on',this.drill.t==='won'?'The engine is at full strength. Trade pieces, not pawns.':'Twenty moves, or a draw, and the fort is held.',{piece:'k',color:this.me})}
  if(this.time){this.base=this.time[0];this.tst=this.time[G.turn()==='w'?0:1]}else this.base=null;
  if(!a.resume&&!a.drill&&!G.history().length)later(()=>{if(M===P)Plan.before()},600);Looks.paint()};
 P.after=function(fen,m,prev,mine){if(this.time){const i=m.color==='w'?0:1;(this.spent[m.color]=this.spent[m.color]||[]).push(Math.max(0,(this.tst!=null?this.tst:this.time[i])-this.time[i]))}
  if(this.drill&&m.color===this.me)this.myN++;af(fen,m,prev,mine);if(this.time)this.tst=this.time[G.turn()==='w'?0:1];
  if(this.on&&this.drill&&this.drill.t==='hold'&&this.myN>=20){this.held=true;this.finish('You held the fort for twenty moves.','fb-draw')}Looks.paint()};
 P.finish=function(msg,key){fi(msg,key);const me=this.cfg.vs==='cpu'?this.me:null,won=me&&((me==='w'&&/White wins/.test(msg))||(me==='b'&&/Black wins/.test(msg))),drawn=/draw|Stalemate/i.test(msg);
  if(this.time&&this.base){const c=me||'w',sp=this.spent[c]||[],i=c==='w'?0:1;let left20=null;if(sp.length>=20)left20=Math.max(0,this.base-sp.slice(0,20).reduce((a,x)=>a+x,0));(ST.clk=ST.clk||[]).unshift({d:today(),base:this.base,spent:sp.map(x=>Math.round(x)),lost:/on time/.test(msg)&&!won,left20});ST.clk=ST.clk.slice(0,12)}
  (ST.games=ST.games||[]).unshift({d:today(),r:won?1:drawn?.5:me?0:null});ST.games=ST.games.slice(0,60);saveST();
  if(this.drill){Drills.result(this.drill,won,drawn,!!this.held);this.held=false}else later(()=>{if(M===P&&!Sheet.isOpen())After.open(msg)},2200)};
 P.leave=function(){lv();if(this.keep){this.cfg=Object.assign(this.cfg,this.keep);this.keep=null}const el=$('#pace');if(el)el.hidden=true;const l=$('#looks');if(l)l.hidden=true}}
setInterval(()=>{if(M===Modes.play)Clock.pace()},500);
// review: a won position you let slip becomes a Win-the-Won drill
{const rr=UI.runReview.bind(UI);UI.runReview=async function(pgn,me){await rr(pgn,me);const rv=this.rv;if(!rv||!rv.done||!me)return;const n=rv.W.length-1,mine=i=>me==='w'?rv.W[i]:100-rv.W[i];if(mine(n)>=90)return;
  for(let i=6;i<n;i++)if(mine(i)>=88&&new Chess(rv.fens[i]).turn()===me){const L=ST.wonmine=ST.wonmine||[];if(!L.some(x=>x.fen===rv.fens[i])){L.unshift({fen:rv.fens[i],d:today()});ST.wonmine=L.slice(0,6);saveST()}break}}}
// ---- Scout the Rival ----
const Scout={
 open(){use('scout');Sheet.open('Scout the Rival',`<p class="note">Type a rival's Lichess name. Their public games show what they play, where they lose, and which lines to drill before you meet them.</p><label for="scu">Their Lichess name</label><div class="row"><input id="scu" value="${esc(LS.get('rival','')||'')}" autocomplete="off" spellcheck="false"><button type="button" class="btn" data-x="go">${ic('eye')} Look up</button></div><div id="scout"></div>`,b=>{
   b.onclick=e=>{const x=e.target.closest('[data-x],[data-o]');if(!x)return;ac();if(x.dataset.o){Sheet.close();go('lesson',{id:x.dataset.o});return}if(x.dataset.x==='print'){printHTML('scouting '+this.u,$('#scout',b).innerHTML);return}this.run($('#scu',b).value.trim(),b)}})},
 match(seq){let best=null,bl=1;for(const id in DATA.openings.items){const m=DATA.openings.items[id].m;let k=0;while(k<seq.length&&k<m.length&&strip(m[k])===strip(seq[k]))k++;if(k>bl||(k===bl&&best&&m.length<DATA.openings.items[best].m.length&&k>1)){bl=k;best=id}}return bl>=2?best:null},
 async run(u,b){const out=$('#scout',b);if(!u){out.innerHTML='<p class="note">Type a name first.</p>';return}LS.set('rival',u);this.u=u;out.innerHTML='<p class="note">Reading their games…</p>';const r=await Leaks.fetch(u);if(r.err){out.innerHTML=`<p class="note">${esc(r.err)}</p>`;return}
  const lu=u.toLowerCase(),nm=p=>p&&p.user?(p.user.name||p.user.id||'').toLowerCase():'',G2=r.games.filter(g=>nm(g.players.white)===lu||nm(g.players.black)===lu);if(!G2.length){out.innerHTML='<p class="note">No rated games found for that name.</p>';return}
  const W={},vE={},vD={},seqs={},fam={};let longN=0,longL=0;
  for(const g of G2){const isW=nm(g.players.white)===lu,mv=g.moves.split(' '),res=g.winner?((g.winner==='white')===isW?1:0):.5;if(mv.length>60){longN++;if(res===0)longL++}
   if(isW){W[mv[0]]=(W[mv[0]]||0)+1}else if(mv[0]==='e4'&&mv[1]){const e=vE[mv[1]]||(vE[mv[1]]={n:0,s:0});e.n++;e.s+=res}else if(mv[0]==='d4'&&mv[1]){const e=vD[mv[1]]||(vD[mv[1]]={n:0,s:0});e.n++;e.s+=res}
   const sk=mv.slice(0,6).join(' ');seqs[sk]=(seqs[sk]||0)+1;const f=((g.opening&&g.opening.name)||'Unnamed').split(':')[0]+(isW?' (as White)':' (as Black)'),F=fam[f]||(fam[f]={n:0,s:0});F.n++;F.s+=res}
  const top=o=>Object.keys(o).sort((a,b)=>(o[b].n||o[b])-(o[a].n||o[a])),pc=(a,n)=>Math.round(100*a/Math.max(1,n)),nW=Object.values(W).reduce((a,x)=>a+x,0),nE=Object.values(vE).reduce((a,x)=>a+x.n,0),nD=Object.values(vD).reduce((a,x)=>a+x.n,0);
  const fw=top(W)[0],ew=top(vE)[0],dw=top(vD)[0],eS=nE?Object.values(vE).reduce((a,x)=>a+x.s,0)/nE:null,dS=nD?Object.values(vD).reduce((a,x)=>a+x.s,0)/nD:null;
  const weak=Object.keys(fam).filter(k=>fam[k].n>=3).sort((a,b)=>fam[a].s/fam[a].n-fam[b].s/fam[b].n)[0];
  const tryMove=eS==null&&dS==null?null:(dS!=null&&(eS==null||dS<eS))?'d4':'e4',lines=top(seqs).slice(0,6).map(s=>this.match(s.split(' '))).filter((x,i,a)=>x&&a.indexOf(x)===i).slice(0,3);
  const bar=(l,v,p,c)=>`<div class="wbar"><div class="wbl"><span>${esc(l)}</span><span>${esc(v)}</span></div><div class="lbar"><i style="width:${p}%;background:${c}"></i></div></div>`;
  out.innerHTML=`<h3>What ${esc(u)} plays · ${G2.length} games</h3>${fw?bar('As White: '+fw,pc(W[fw],nW)+'%',pc(W[fw],nW),'#b9831f'):''}${ew?bar('Against e4: '+ew,pc(vE[ew].n,nE)+'%',pc(vE[ew].n,nE),'#b9831f'):''}${dw?bar('Against d4: '+dw,pc(vD[dw].n,nD)+'%',pc(vD[dw].n,nD),'#b9831f'):''}${weak?bar('Weakest: '+weak,`scores ${pc(fam[weak].s,fam[weak].n)}%`,100-pc(fam[weak].s,fam[weak].n),'var(--r)'):''}
<h3>Your best try</h3><p class="note">${tryMove?`With White, open <b>${tryMove}</b>: they score ${pc((tryMove==='d4'?dS:eS)*100,100)}% against it.`:'Not enough games against e4 or d4 to say.'} ${longN>=3?`In games past move 30 they lost ${longL} of ${longN}${longL/longN>=.5?', so keep the pieces on and play long':''}.`:''}</p>
${lines.length?`<h3>Lines to drill</h3><div class="chips">${lines.map(id=>`<button type="button" class="chip" data-o="${id}">${esc(DATA.openings.items[id].t)}</button>`).join('')}</div>`:''}<div class="row"><button type="button" class="btn plain" data-x="print">${ic('note')} Prep sheet</button></div>`}
};

// ===== Set D, keep going: the Daily Ten, the Sunday Letter, a scoresheet for real games, and a live table =====
const Daily={on:false,q:[],i:0,t0:0,
 mix(){const out=[];dueList().slice(0,4).forEach(id=>out.push(['o',id,'Review']));const n=nextId('o');if(!out.some(x=>x[1]===n))out.push(['o',n,'New']);out.push(['e',nextId('e'),'Ending']);return out},
 week(){const t=today(),d0=new Date(t+'T12:00:00'),dow=(d0.getDay()+6)%7,out=[];for(let i=0;i<7;i++){const d=addDays(t,i-dow),D=ST.days[d];out.push([['M','T','W','T','F','S','S'][i],!!(D&&(D.moves||D.reviews)),d>t])}return out},
 open(){use('daily');const mix=this.mix(),wk=this.week(),n=wk.filter(x=>x[1]).length,ttl=k=>k==='o'?DATA.openings.items:k==='p'?DATA.plans.items:DATA.endings.items;
  Sheet.open('The Daily Ten',`<div class="dring" role="img" aria-label="Ten minutes">10:00</div><h3>Today's mix</h3><ul class="list">${mix.map(m=>`<li><div class="item">${Mn.badge(m[0]+'-'+m[1])}<span><b>${esc(m[2])}: ${esc(ttl(m[0])[m[1]].t)}</b><small>${m[2]==='Review'?'Due today, old lines first':m[2]==='New'?'Picture, sentence, then play it':'Against the engine'}</small></span></div></li>`).join('')}</ul>
<div class="wdots">${wk.map(d=>`<span class="${d[1]?'on':''}${d[2]?' fut':''}"><i>${d[1]?'✓':''}</i>${d[0]}</span>`).join('')}</div><p class="note"><b>${n} day${n===1?'':'s'}</b> this week. Mixed practice in short daily sessions beats one long session.</p><div class="row"><button type="button" class="btn" data-x="go">${ic('play')} Start today's ten</button></div>`,b=>{b.onclick=e=>{if(!e.target.closest('[data-x]'))return;ac();Sheet.close();this.start(mix)}})},
 start(mix){this.on=true;this.q=mix;this.i=0;this.t0=Date.now();this.run()},
 run(){const m=this.q[this.i];if(!m){this.stop(true);return}toast(`Your ten · ${this.i+1} of ${this.q.length}`,2200);go(m[0]==='o'?'lesson':m[0]==='p'?'plan':'ending',{id:m[1],review:m[2]==='Review'})},
 step(k,id){if(!this.on)return;const m=this.q[this.i];if(!m||m[1]!==id)return;this.i++;const mins=Math.round((Date.now()-this.t0)/60000);
  later(()=>{if(!this.on)return;if(this.i>=this.q.length||mins>=10){this.stop(true);return}Sheet.open('Next in your ten',`<p class="note">${this.i} of ${this.q.length} done, ${mins} minute${mins===1?'':'s'} in.</p><div class="row"><button type="button" class="btn plain" data-x="stop">Stop here</button><button type="button" class="btn" data-x="go">${ic('next')} Next</button></div>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;ac();Sheet.close();if(x.dataset.x==='go')this.run();else this.stop(false)}},{low:true})},2600)},
 stop(done){this.on=false;if(done){(ST.ten=ST.ten||{})[today()]=1;saveST();SFX.win();toast('Today\'s ten is done. See you tomorrow.',4000)}}
};
// ---- the Sunday Letter, from a different master each week, read in his own recorded voice ----
const Letter={
 wk(){const d=new Date(),s=new Date(d);s.setDate(d.getDate()-d.getDay());return dstr(s)},
 who(){const W=['steinitz','lasker','morphy','anderssen','staunton'],n=Math.floor(new Date(this.wk()+'T12:00:00').getTime()/6048e5);return W[n%5]},
 keys(){const t=today(),last=[...Array(7)].map((_,i)=>addDays(t,-i)),prev=[...Array(7)].map((_,i)=>addDays(t,-7-i)),act=last.filter(d=>ST.days[d]&&(ST.days[d].moves||ST.days[d].reviews)).length;
  const learned=last.reduce((a,d)=>a+(((ST.learn||{})[d]||[]).length),0),acc=L=>{let m=0,g=0;L.forEach(d=>{const D=ST.days[d];if(D){m+=D.moves;g+=D.good}});return m>=10?g/m:null},a1=acc(last),a0=acc(prev),games=(ST.games||[]).filter(x=>x.d>=last[6]).length,puz=(ST.puzzles||[]).filter(p=>!p.ok).length,due=dueList().length;
  const k=['hi',act===0?'d0':act<=2?'d1':act<=6?'d3':'d7',learned===0?'l0':learned<5?'l1':'l5',due?'due':'nodue'];if(a1!=null&&a0!=null)k.push(a1>=a0?'acc_up':'acc_dn');if(puz)k.push('puz');k.push(games?'games':'games0');const leak=LS.get('leakTop',null);if(leak)k.push('leak');
  const aims=[];if(due)aims.push('a_review');if(learned<5)aims.push('a_new');if(games<2)aims.push('a_game');if(puz)aims.push('a_puz');if(leak)aims.push('a_leak');aims.push('a_mate','a_end');k.push('aims',...[...new Set(aims)].slice(0,3),'bye');return k},
 url(w,k){return `audio/letter/${w}/${k}.mp3?v=${BUILD}`},
 text(keys){const L=MORE.letter;let n=0;return keys.map(k=>k.startsWith('a_')?`${++n}. ${L[k]}`:L[k])},
 open(){use('letter');const wk=this.wk(),A=ST.letters=ST.letters||{};if(!A[wk]){A[wk]={w:this.who(),k:this.keys()};for(const x of Object.keys(A).sort().slice(0,-6))delete A[x];saveST()}const cur=A[wk],w=cur.w,lines=this.text(cur.k),nm=WHO[w][0];
  const earlier=Object.keys(A).filter(x=>x!==wk).sort().reverse();
  Sheet.open('The Sunday Letter',`<div class="letter"><div class="lhead">${Tour.head(w,'sm act')}<div><small>Week of ${esc(wk)}</small><b>Dear friend,</b></div></div>${lines.slice(1,-1).map(l=>`<p>${esc(l)}</p>`).join('')}<p>${esc(lines[lines.length-1])}</p><p class="lsig">${esc(nm.split(' ').map((x,i,a)=>i<a.length-1?x[0]+'.':x).join(' '))}</p></div>
<div class="row"><button type="button" class="btn" data-x="read">${ic('speaker')} Read letter</button><button type="button" class="btn plain" data-x="copy">${ic('book')} Copy</button><button type="button" class="btn plain" data-x="send">${ic('play')} Send</button></div>
${earlier.length?`<h3>Earlier letters</h3><ul class="list">${earlier.map(x=>`<li><button type="button" class="item" data-wk="${x}"><span><b>${esc(x)} · ${esc(WHO[A[x].w][0])}</b><small>${esc(this.text(A[x].k)[1]||'')}</small></span></button></li>`).join('')}</ul>`:''}<p class="note">Written by the app from your own week. The masters are cartoons and never said this. A new letter comes every Sunday.</p>`,b=>{
   b.onclick=async e=>{const x=e.target.closest('[data-x]'),o=e.target.closest('[data-wk]');if(o){ac();this.show(o.dataset.wk);return}if(!x)return;ac();const txt=lines.join('\n');
    if(x.dataset.x==='read')this.read(w,cur.k,x);else if(x.dataset.x==='copy'){try{await navigator.clipboard.writeText(txt);toast('Letter copied.')}catch(err){toast('Copying is not available here.')}}else{try{if(navigator.share)await navigator.share({title:'The Sunday Letter',text:txt});else{await navigator.clipboard.writeText(txt);toast('Letter copied. Paste it into a message.')}}catch(err){}}}})},
 show(wk){const c=(ST.letters||{})[wk];if(!c)return;const lines=this.text(c.k);Sheet.open('Letter of '+wk,`<div class="letter">${lines.map(l=>`<p>${esc(l)}</p>`).join('')}<p class="lsig">${esc(WHO[c.w][0])}</p></div><div class="row"><button type="button" class="btn" data-x="read">${ic('speaker')} Read letter</button><button type="button" class="btn plain" data-x="back">Back</button></div>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;ac();x.dataset.x==='read'?this.read(c.w,c.k,x):this.open()}})},
 async read(w,keys,btn){if(!S.sound){toast('Sound is off. Turn it on in the menu.');return}if(this.au){this.au.pause();this.au=null;return}const au=this.au=new Audio();Voice.stop();Reader.stop();
  for(const k of keys){if(this.au!==au)return;const ok=await new Promise(res=>{au.onended=()=>res(true);au.onerror=()=>res(false);au.src=this.url(w,k);const p=au.play();if(p&&p.catch)p.catch(()=>res(false))});if(!ok){toast('The letter could not be played. Check the connection.');break}}if(this.au===au)this.au=null}
};
// ---- Scoresheet: record a game played on a real board ----
Modes.score={tab:'play',
 h:{canPick:(s,p)=>p.color===G.turn()&&!Modes.score.res,move:mv=>Modes.score.move(mv)},
 enter(a,t){use('score');const sv=LS.get('otb',null);G=new Chess();this.res=null;this.tw=[0,0];this.t0=Date.now();if(sv&&!a.fresh){G.load_pgn(sv.pgn);this.tw=sv.tw||[0,0]}Board.game=G;Board.setFlip(false);Board.last=lastMove();Board.render();evalBar(null);this.acts();this.draw();
  coach('Scoresheet','Tap the piece, then the square. Or tap Speak and say the move. Keep your eyes on the real board.',{piece:'k',color:G.turn()});
  clearInterval(this.iv);this.iv=setInterval(()=>{if(M!==this||this.res)return;const now=Date.now(),i=G.turn()==='w'?0:1;this.tw[i]+=(now-this.t0)/1000;this.t0=now;this.draw()},1000)},
 acts(){setActs([{icon:'undo',label:'Undo',fn:()=>{if(G.undo()){Board.last=lastMove();Board.render();this.save();this.draw()}}},{icon:'mic',label:'Speak',fn:()=>listen()},{icon:'check',label:'Result',fn:()=>this.result()},{icon:'chart',label:'Review',pri:!!this.res,fn:()=>UI.review(G.pgn(),null)},{icon:'eye',label:this.dim?'Bright':'Dim',fn:()=>this.dimmer()}])},
 draw(){const h=G.history(),n=h.length,ln=[];for(let i=Math.max(0,n-(n%2?5:6));i<n;i+=2)ln.push(`${i/2+1}. ${h[i]}${h[i+1]?' '+h[i+1]:''}`);setHead('Scoresheet',`White ${fmtT(this.tw[0])} · Black ${fmtT(this.tw[1])}`);if(n)$('#cmsg').textContent=ln.join('   ')+(this.res?'   '+this.res:'')},
 move(mv){const fen=G.fen(),prev=lastMove(),m=G.move(mv);if(!m)return;Board.show(m);told(fen,m,prev,{brief:true});this.t0=Date.now();this.save();later(()=>this.draw(),50);if(G.game_over())this.result()},
 save(){LS.set('otb',{pgn:G.pgn(),tw:this.tw})},
 result(){Sheet.open('Result',`<div class="chips">${['1-0','½-½','0-1'].map(r=>`<button type="button" class="chip" data-r="${r}">${r}</button>`).join('')}</div><p class="note">White won, a draw, or Black won.</p>`,b=>{b.onclick=e=>{const x=e.target.closest('[data-r]');if(!x)return;ac();this.res=x.dataset.r;const L=ST.otb=ST.otb||[];L.unshift({d:today(),pgn:G.pgn(),r:this.res});ST.otb=L.slice(0,30);(ST.games=ST.games||[]).unshift({d:today(),r:null});saveST();LS.set('otb',null);Sheet.close();this.acts();this.draw();later(()=>After.open('Game recorded: '+this.res+'.'),400)}})},
 async dimmer(){this.dim=!this.dim;document.body.classList.toggle('dim',this.dim);try{if(this.dim&&navigator.wakeLock)this.lock=await navigator.wakeLock.request('screen');else if(this.lock){this.lock.release();this.lock=null}}catch(e){}this.acts()},
 leave(){clearInterval(this.iv);this.dim=false;document.body.classList.remove('dim');try{if(this.lock)this.lock.release()}catch(e){}this.lock=null}
};
// ---- Live Table: two phones, one board, through a small public relay (ntfy.sh). Only the moves travel. ----
const Live={relay:'https://ntfy.sh/',
 code(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<6;i++)s+=a[Math.floor(Math.random()*a.length)];return s},
 open(){use('live');Sheet.open('Live Table',`<p class="note">Play a friend in real time, each on your own phone, with clocks. The moves pass through ntfy.sh, a free public relay: only the moves and the table code travel, nothing about you. Anyone who guessed the six-letter code could watch.</p>
<div class="row"><button type="button" class="btn" data-n="w">New table: I am White</button><button type="button" class="btn plain" data-n="b">I am Black</button></div><label for="lvc">Or join a table: type its code</label><div class="row"><input id="lvc" maxlength="6" autocapitalize="characters" spellcheck="false" placeholder="K7QF2M"><button type="button" class="btn plain" data-x="join">Join</button></div><label for="lvt">Clock, minutes each</label><select id="lvt">${[3,5,10,15,30].map(m=>`<option value="${m}"${m===10?' selected':''}>${m}</option>`).join('')}</select>`,b=>{
   b.onclick=e=>{const n=e.target.closest('[data-n]'),x=e.target.closest('[data-x]');if(n){ac();Sheet.close();go('live',{code:this.code(),me:n.dataset.n,min:+$('#lvt',b).value,host:true})}else if(x){const c=$('#lvc',b).value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==6){toast('A table code has six letters and numbers.');return}ac();Sheet.close();go('live',{code:c,me:null})}}})},
 hash(v){const p=v.split('.');if(!/^[A-Z0-9]{6}$/.test(p[0]))return false;go('live',{code:p[0],me:p[1]==='b'?'b':p[1]==='w'?'w':null});return true}
};
Modes.live={tab:'play',
 h:{canPick:(s,p)=>{const L=Modes.live;return L.on&&p.color===L.me&&p.color===G.turn()},move:mv=>Modes.live.move(mv)},
 enter(a,t){this.code=a.code;this.me=a.me;this.min=a.min||10;this.id=Math.random().toString(36).slice(2,10);this.on=false;this.mv=[];this.time=[this.min*60,this.min*60];this.peer=false;G=new Chess();Board.game=G;Board.setFlip(this.me==='b');Board.last=null;Board.render();evalBar(null);
  setHead('Live Table',`Table ${this.code}`);this.acts();coach('Connecting…','Opening the table.',{piece:'k',color:this.me||'w'});this.listen();clearInterval(this.iv);let last=Date.now();
  this.iv=setInterval(()=>{const now=Date.now(),dt=(now-last)/1000;last=now;if(M!==this||!this.on||!this.mv.length||G.game_over())return;const i=G.turn()==='w'?0:1;this.time[i]=Math.max(0,this.time[i]-dt);this.clk();if(this.time[i]===0&&G.turn()===this.me){this.send({t:'flag'});this.over(`${sideName(this.me==='w'?'b':'w')} wins on time.`)}},250)},
 acts(){setActs([{icon:'play',label:'Invite',pri:!this.peer,fn:()=>this.invite()},{icon:'note',label:'Good move!',fn:()=>this.send({t:'say',x:'Good move!'})},{icon:'plus',label:'Draw?',fn:()=>this.send({t:'say',x:'Draw?'})},{icon:'restart',label:'Rematch',fn:()=>this.send({t:'say',x:'Rematch?'})},{icon:'more',label:'More',fn:()=>UI.more()}])},
 clk(){const top=this.me==='b'?0:1,box=$('#clocks');box.classList.add('on');$('#bsub').hidden=true;$('#ck0').textContent=fmtT(this.time[top]);$('#ck1').textContent=fmtT(this.time[1-top]);const tw=G.turn()==='w'?0:1;$('#ck0').classList.toggle('act',tw===top);$('#ck1').classList.toggle('act',tw!==top)},
 listen(){try{if(this.es)this.es.close()}catch(e){}let es;try{es=new EventSource(Live.relay+'gd-live-'+this.code+'/sse?since=all')}catch(e){this.fail();return}this.es=es;const tm=setTimeout(()=>{if(!this.opened)this.fail()},12000);
  es.onopen=()=>{this.opened=true;clearTimeout(tm);if(!this.me){this.wantSeat=true;later(()=>{if(!this.me){this.me=this.hostC?(this.hostC==='w'?'b':'w'):'b';Board.setFlip(this.me==='b')}this.send({t:'hi',c:this.me});this.ready()},2500)}else{this.send({t:'hi',c:this.me,min:this.min});this.ready()}};
  es.onmessage=e=>{let d;try{const ev=JSON.parse(e.data);d=JSON.parse(ev.message);d.ts=ev.time||0}catch(err){return}this.got(d)};es.onerror=()=>{if(!this.opened)this.fail()}},
 ready(){this.on=true;this.clk();coach(this.peer?'Your friend is here':'Waiting for your friend',this.peer?(G.turn()===this.me?'Your move.':'Their move.'):`Tap Invite and send the link, or tell them the code ${this.code}.`,{piece:'k',color:this.me});Looks.paint()},
 fail(){coach('The relay could not be reached','Check the connection. A Friend at the Table works with links instead, with no relay.',{piece:'k',color:this.me||'w'});toast('The live relay could not be reached.',4000)},
 got(d){if(d.id===this.id)return;if(d.t==='hi'){if(!this.peer){this.peer=true;this.acts()}if(d.min&&!this.mv.length){this.min=d.min;this.time=[d.min*60,d.min*60]}if(d.c&&!this.me){this.hostC=d.c}if(this.on)this.ready();if(d.c&&!d.ack)this.send({t:'hi',c:this.me,ack:1,min:this.min});return}
  if(d.t==='mv'){if(d.n!==this.mv.length)return;const m=G.move(mvU(d.u));if(!m)return;this.mv.push(d.u);if(d.clk)this.time=d.clk;Board.show(m);Voice.say(moveKeys(m));this.clk();this.peer=true;if(G.game_over())this.end();else coach('Your move',`They played ${m.san}.`,{piece:m.piece,color:m.color});Looks.paint();return}
  if((d.t==='say'||d.t==='flag')&&Date.now()/1000-d.ts>30)return;
  if(d.t==='say'){toast(`Your friend: ${d.x}`,3500);SFX.pop();return}if(d.t==='flag')this.over(`${sideName(this.me)} wins on time.`)},
 async send(o){o.id=this.id;try{await fetch(Live.relay+'gd-live-'+this.code,{method:'POST',body:JSON.stringify(o)})}catch(e){toast('That did not reach the relay. Check the connection.')}},
 move(mv){const m=G.move(mv);if(!m)return;Board.show(m);this.mv.push(uci(m));this.send({t:'mv',u:uci(m),n:this.mv.length-1,clk:this.time});this.clk();if(G.game_over())this.end();else coach('Their move','Sent. Waiting for the reply.',{piece:m.piece,color:m.color});Looks.paint()},
 end(){const msg=G.in_checkmate()?`${sideName(G.turn()==='w'?'b':'w')} wins by checkmate.`:'The game is a draw.';this.over(msg)},
 over(msg){this.on=false;Board.locked=true;coach('Game over',msg,{piece:'k',color:this.me||'w'});(ST.games=ST.games||[]).unshift({d:today(),r:null});saveST();later(()=>After.open(msg),1500)},
 async invite(){const url=location.origin+location.pathname+'#live='+this.code+'.'+(this.me==='w'?'b':'w'),text=`Sit down at my live chess table (code ${this.code}).`;try{if(navigator.share)await navigator.share({title:'The Great Divan',text,url});else{await navigator.clipboard.writeText(text+' '+url);toast('Invitation copied. Paste it into a message.')}}catch(e){}},
 leave(){clearInterval(this.iv);try{if(this.es)this.es.close()}catch(e){}this.es=null;this.opened=false;$('#clocks').classList.remove('on');$('#bsub').hidden=false}
};

// ===== wiring for the twenty newer add-ons: Story-page sets, add-ons list, menu switches, More rows, links =====
const AD3=[
 ['A','Sharpen your eye',[['wood','🐦','Woodpecker Loop','The same puzzles, faster every lap',()=>Wood.open()],['looks','👀','The Three Looks','Checks, captures, threats before every move',()=>Wire2.looks()],['mates','🛏️','The Mate Gallery','Thirty named mates, one picture each',()=>Mates.open()],['radar','📡','Loose Piece Radar','Unguarded pieces light up',()=>Wire2.radar()],['missed','🎯','Missed Shots','Tactics you walked past in your games',()=>Missed.open()]]],
 ['B','Make it stick',[['draw','✏️','Draw Your Own','Your own picture and voice for a lesson',()=>Draw.open()],['comic','💬','Comic Strip','An opening in six panels',()=>Comic.open()],['teach','🧑‍🏫','Teach It Back','Say why each move is played',()=>Teach.open()],['skel','🦴','Pawn Skeletons','Twelve shapes that tell the plan',()=>Skel.open()],['night','🌙','Night Watch','Two minutes before bed, a test at breakfast',()=>Night.open()]]],
 ['C','Win the game',[['plancard','📋','Game Plan Card','Decide before you sit down',()=>Plan.open()],['wonwon','🏆','Win the Won Game','You are ahead: prove it',()=>Drills.open('won')],['fort','🛡️','Hold the Fort','Worse? Hold for twenty moves',()=>Drills.open('hold')],['clock','⏱️','Clock Coach','Where your minutes went',()=>Clock.open()],['scout','🔭','Scout the Rival','A rival\'s openings and weak spots',()=>Scout.open()]]],
 ['D','Keep going',[['daily','🔟','The Daily Ten','One button, ten minutes, done',()=>Daily.open()],['letter','✉️','The Sunday Letter','A weekly word from a master',()=>Letter.open()],['q3','❓','Three Questions','After every game, before the next',()=>Wire2.q3()],['score','📝','Scoresheet','Record a game on a real board',()=>go('score',{})],['live','📡','Live Table','Two phones, one board, live clocks',()=>Live.open()]]]];
AD3.forEach(s=>s[2].forEach(a=>ADDONS.push([a[0],a[2],'Story page › Twenty more',a[3],a[4]])));
const Wire2={
 init(){['pace','q3','night','morning','plancard'].forEach(k=>{if(S[k]===undefined)S[k]=true});
  const nad=$('#newad');if(nad&&!$('#more20'))nad.insertAdjacentHTML('afterend',`<div class="panel newad" id="nightp" hidden></div><div class="panel newad" id="more20"><h2>Twenty more</h2><p class="note">Four sets of five. Tap one to try it.</p>${AD3.map((s,si)=>`<h3>Set ${s[0]} · ${esc(s[1])}</h3><div class="adgrid">${s[2].map((a,i)=>`<button type="button" class="adt" data-s="${si}" data-i="${i}"><span class="mbadge" aria-hidden="true">${a[1]}</span><b>${esc(a[2])}</b></button>`).join('')}</div>`).join('')}</div>`);
  const m2=$('#more20');if(m2)m2.onclick=e=>{const b=e.target.closest('.adt');if(b){ac();AD3[+b.dataset.s][2][+b.dataset.i][4]()}};
  const cc=$('#coach');if(cc&&!$('#looks'))cc.insertAdjacentHTML('beforebegin','<div class="looks panel" id="looks" hidden aria-live="polite"></div>');
  const ck=$('#clocks');if(ck&&!$('#pace'))ck.insertAdjacentHTML('afterend','<div class="pace" id="pace" hidden role="img" aria-label="Pace bar"></div>');
  {const r0=Board.render.bind(Board);Board.render=function(){r0();try{Looks.radar();Looks.paint()}catch(e){}}}
  {const mu=UI.menu.bind(UI);UI.menu=function(){mu();const at=$('#sbody [data-sw="cool"]');if(at)at.insertAdjacentHTML('afterend',`<button type="button" class="sw" data-sw="looks" aria-pressed="${!!S.looks}">Three looks before my move</button><button type="button" class="sw" data-sw="radar" aria-pressed="${!!S.radar}">Loose piece radar in games</button><button type="button" class="sw" data-sw="plancard" aria-pressed="${S.plancard!==false}">Game plan card before games</button><button type="button" class="sw" data-sw="q3" aria-pressed="${S.q3!==false}">Three questions after games</button><button type="button" class="sw" data-sw="pace" aria-pressed="${S.pace!==false}">Pace bar under the clock</button>`);
   const b=$('#sbody');if(b)b.addEventListener('click',e=>{const x=e.target.closest('[data-sw]');if(x&&['looks','radar'].includes(x.dataset.sw))later(()=>{if(!S.radar)Board.heat(null);Looks.paint();Looks.radar()},50)})}}
  {const mo=UI.more.bind(UI);UI.more=function(){mo();const ul=$('#sbody ul.list');if(!ul)return;const inL=M===Modes.lesson||M===Modes.plan||M===Modes.ending,rw=(i,l,a,s)=>`<li><button type="button" class="item" data-b="${a}">${ic(i)}<span><b>${l}</b>${s?`<small>${s}</small>`:''}</span></button></li>`;
   ul.insertAdjacentHTML('afterbegin',(inL?rw('note','Draw my own picture','draw','Stickers, your sentence, your voice'):'')+(M===Modes.lesson?rw('book','Comic strip','comic','This opening in six panels')+rw('bulb','Teach it back','teach','Say why each move is played'):'')+rw('eye','Count the loose pieces','radar','Quiz: which pieces nobody guards')+rw('check','Three looks now','looks','Checks, captures, threats'));
   ul.addEventListener('click',e=>{const x=e.target.closest('[data-b]');if(!x)return;ac();const a=x.dataset.b;Sheet.close();if(a==='draw')Draw.open();else if(a==='comic')Comic.open(M.id);else if(a==='teach')Teach.open(M.id);else if(a==='radar')Looks.quiz();else if(a==='looks')Wire2.lookNow()})}}
  Object.assign(Wire.routes,{wood:()=>Wood.open(),mates:()=>Mates.open(),missed:()=>Missed.open(),draw:()=>Draw.open(),comic:()=>Comic.open(),teach:()=>Teach.open(),skeletons:()=>Skel.open(),night:()=>Night.open(),plan:()=>Plan.open(),won:()=>Drills.open('won'),fort:()=>Drills.open('hold'),clock:()=>Clock.open(),scout:()=>Scout.open(),daily:()=>Daily.open(),letter:()=>Letter.open(),questions:()=>Wire2.q3(),score:()=>go('score',{}),live:()=>Live.open(),more20:()=>{UI.screen('story','story');later(()=>{const e=$('#more20');if(e)e.scrollIntoView({block:'start'})},300)}});
  {const h0=Wire.hash.bind(Wire);Wire.hash=function(k,v){if(k==='live'&&v)return Live.hash(v);return h0(k,v)}}
  Night.panel();setInterval(()=>Night.panel(),6e4)},
 looks(){use('looks');Sheet.open('The Three Looks',`<p class="note">Before every move: is there a check, a capture, a threat? Most club games are lost to one move nobody looked for. With this on, the three answers sit above the board before each of your moves in a game, and you can answer them yourself before you read them.</p><button type="button" class="sw" data-sw2="looks" aria-pressed="${!!S.looks}">Three looks before my moves</button>${M?'<div class="row"><button type="button" class="btn" data-x="now">Three looks now</button></div>':''}`,b=>{b.onclick=e=>{const s=e.target.closest('[data-sw2]'),x=e.target.closest('[data-x]');if(s){S.looks=!S.looks;saveS();s.setAttribute('aria-pressed',String(!!S.looks));Looks.paint()}else if(x){ac();this.lookNow()}}})},
 radar(){use('radar');Sheet.open('Loose Piece Radar',`<p class="note">Loose pieces drop off. With the radar on, in games and on the map your unguarded pieces glow yellow and theirs glow red. Count them yourself first; the quiz keeps score.</p><button type="button" class="sw" data-sw2="radar" aria-pressed="${!!S.radar}">Radar in games and on the map</button><p class="note">You have called ${(ST.radar||{}).right||0} of ${(ST.radar||{}).n||0} right.</p><div class="row"><button type="button" class="btn" data-x="quiz">${M?'Quiz me on this board':'Quiz me'}</button></div>`,b=>{b.onclick=e=>{const s=e.target.closest('[data-sw2]'),x=e.target.closest('[data-x]');if(s){S.radar=!S.radar;saveS();s.setAttribute('aria-pressed',String(!!S.radar));if(!S.radar)Board.heat(null);else Looks.radar()}else if(x){ac();if(!M){go('explore',{fen:'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 6 5'});later(()=>Looks.quiz(),700)}else Looks.quiz()}}})},
 lookNow(){const me=Looks.me()||G.turn(),r=Looks.calc(G,me);Sheet.open('Three looks',`<p class="note">For ${sideName(me)}, in this position.</p><p><b>Checks:</b> ${esc(r.checks.join(', ')||'none')}</p><p><b>Captures that win something:</b> ${esc(r.caps.join(', ')||'none')}</p><p><b>Threats to you:</b> ${esc(r.thr.join(', ')||'nothing hanging')}</p><button type="button" class="sw" data-sw2="looks" aria-pressed="${!!S.looks}">Show this before every move in games</button>`,b=>{b.onclick=e=>{const s=e.target.closest('[data-sw2]');if(s){S.looks=!S.looks;saveS();s.setAttribute('aria-pressed',String(!!S.looks));Looks.paint()}}})},
 q3(){After.open('Your last game.')}
};

// ===== the story on the board, round 2 (22 Dec 2026, his feedback) =====
// He wants the main pieces themselves to turn into the story, no sound words, no comic close-up,
// and help remembering the moves: "I am not reading a comic book, I am preparing for battle".
//  · the cast: the lesson's hero piece becomes its story character holding the story prop; the target gets a red ring
//  · the battle map: every move leaves a numbered marker, so the whole route is on the board at the end
//  · the battle order: the line in phases (Deploy, Strike, Finish) under the board; in practice your moves are hidden
//    until you play them, and the first time through a faint map shows where your pieces go
const Scene={n:0,
 on(){return S.story!==false&&!calm()&&Board.alive},
 key(){return M===Modes.lesson&&M.id?'o-'+M.id:M===Modes.plan?'p-'+M.id:M===Modes.ending?'e-'+M.id:null},
 lay(c){let l=$('.'+c,Board.wrap);if(!l){l=document.createElement('div');l.className=c;l.setAttribute('aria-hidden','true');Board.wrap.appendChild(l)}return l},
 pct(s){const [x,y]=Board.xy(s);return [x*12.5,y*12.5]},
 clear(){const l=$('.sfx',Board.wrap);if(l)l.innerHTML=''},
 path(m){const f=FILES.indexOf(m.from[0]),r=+m.from[1],F=FILES.indexOf(m.to[0]),R=+m.to[1],out=[m.from];
  if(m.piece==='n'){out.push(Math.abs(F-f)===2?FILES[F]+r:FILES[f]+R)}else{const df=Math.sign(F-f),dr=Math.sign(R-r);let x=f+df,y=r+dr,k=0;while((x!==F||y!==R)&&k++<8){out.push(FILES[x]+y);x+=df;y+=dr}}out.push(m.to);return out},
 hits(m){const gr=A.grid(G);return A.from(gr,m.to).filter(s=>gr[s]&&gr[s].color!==m.color&&gr[s].type!=='p').slice(0,3)},
 // the move itself: glowing path, captured piece knocked off, beams to what it now attacks
 play(m){if(!this.on())return;const id=++this.n,l=this.lay('sfx');l.innerHTML='';
  this.path(m).forEach((s,i)=>{const [x,y]=this.pct(s);setTimeout(()=>{if(id===this.n)l.insertAdjacentHTML('beforeend',`<div class="trl" style="left:${x}%;top:${y}%"></div>`)},i*70)});
  if(m.captured){const [x,y]=this.pct(m.flags.includes('e')?m.to[0]+m.from[1]:m.to),c=(m.color==='w'?'b':'w')+m.captured.toUpperCase();l.insertAdjacentHTML('beforeend',`<div class="pc on ${c} vic" style="left:${x}%;top:${y}%;--dx:${x>50?-1:1}"></div>`)}
  const hit=this.hits(m);if(hit.length){const [a,b]=this.pct(m.to);l.insertAdjacentHTML('beforeend',`<svg class="beams" viewBox="0 0 100 100" preserveAspectRatio="none">${hit.map(s=>{const [c,d]=this.pct(s);return `<line x1="${a+6.25}" y1="${b+6.25}" x2="${c+6.25}" y2="${d+6.25}"/>`}).join('')}</svg>`+hit.map(s=>{const [c,d]=this.pct(s);return `<b class="bang" style="left:${c+9}%;top:${d-1}%">!</b>`}).join(''))}
  setTimeout(()=>{if(id===this.n)l.innerHTML=''},2600)},
 curtains(){if(!this.on())return;const w=Board.wrap;$$('.curt',w).forEach(e=>e.remove());w.insertAdjacentHTML('beforeend','<i class="curt l" aria-hidden="true"></i><i class="curt r" aria-hidden="true"></i>');setTimeout(()=>$$('.curt',w).forEach(e=>e.remove()),1700)},

 // ---- the cast ----
 // who acts: the memory picture names its actors ("wN bK"); the first is the hero, the second the target
 setup(){const k=this.key();if(!k||!M.it){this.drop();return}if(this.k===k&&this.cast)return;this.drop();this.k=k;const it=M.it,mn=Mn.get(k)||{};
  let start,line=[];
  if(M===Modes.lesson){start=new Chess();const g=new Chess();for(const s of it.m){const m=g.move(s);if(!m)break;line.push({from:m.from,to:m.to,color:m.color,piece:m.piece,san:m.san,cap:!!m.captured,chk:/[+#]/.test(m.san)})}}
  else{start=new Chess(it.fen);if(M===Modes.plan)line=(it.ghost||[]).map(u=>{const p=start.get(u.slice(0,2));return p?{from:u.slice(0,2),to:u.slice(2,4),color:p.color,piece:p.type}:null}).filter(Boolean)}
  const acts=(Array.isArray(mn.a)?mn.a:String(mn.a||'').split(/\s+/)).filter(a=>/^[wb][KQRBNP]$/.test(a));
  if(!acts.length){const f=line.find(x=>x.color===it.s&&x.piece!=='p')||line.find(x=>x.color===it.s);acts.push(f?f.color+f.piece.toUpperCase():it.s+'K')}
  const find=(code,near)=>{const c=code[0],t=code[1].toLowerCase(),f=line.find(x=>x.color===c&&x.piece===t);if(f)return f.from;const B=start.board(),all=[];for(let r=0;r<8;r++)for(let q=0;q<8;q++){const p=B[r][q];if(p&&p.color===c&&p.type===t)all.push(FILES[q]+(8-r))}
   // a piece that never moves: take the one nearest where the hero ends up (the weak pawn, the king in the corner)
   if(near&&all.length>1){const d=s=>Math.max(Math.abs(FILES.indexOf(s[0])-FILES.indexOf(near[0])),Math.abs(+s[1]-+near[1]));all.sort((x,y)=>d(x)-d(y))}return all[0]||null};
  const props=(mn.p||[]).slice(0,2);
  const h0=find(acts[0]);let hEnd=h0;for(const x of line)if(x.from===hEnd)hEnd=x.to;
  this.cast=acts.slice(0,2).map((code,i)=>({code,sq0:i?find(code,hEnd):h0,sq:null,hero:!i,prop:!i?props[0]:null})).filter(a=>a.sq0);
  this.cast.forEach(a=>a.sq=a.sq0);this.line=line;this.it=it;this.mode=M===Modes.lesson?'o':M===Modes.plan?'p':'e';
  this.draw();this.brief()},
 drop(){this.cast=null;this.k=null;this.line=[];$$('.scast,.bmap',Board.wrap).forEach(e=>e.remove());$$('.sq.starsq',Board.wrap).forEach(e=>e.classList.remove('starsq'));const o=$('#order');if(o){o.hidden=true;o.innerHTML=''}},
 // follow the actors as they move
 follow(m){if(!this.cast)return;for(const a of this.cast){if(m.to===a.sq&&m.color!==a.code[0])a.sq=null;else if(m.from===a.sq)a.sq=m.to}
  if(m.flags&&(m.flags.includes('k')||m.flags.includes('q'))){const r=m.color==='w'?'1':'8',rf=m.flags.includes('k')?['h','f']:['a','d'];for(const a of this.cast)if(a.sq===rf[0]+r)a.sq=rf[1]+r}
  this.draw()},
 reset(){if(!this.cast)return;this.cast.forEach(a=>a.sq=a.sq0);this.draw()},
 draw(){if(!this.cast)return;const l=this.lay('scast');$$('.sq.starsq',Board.wrap).forEach(e=>e.classList.remove('starsq'));if(!this.on()){l.innerHTML='';return}
  for(const a of this.cast){let el=$(`[data-a="${a.code}"]`,l);
   if(!a.sq){if(el)el.remove();continue}
   const [x,y]=this.pct(a.sq),c=a.code[0],t=a.code[1].toLowerCase();
   if(!el){l.insertAdjacentHTML('beforeend',a.hero?`<div class="star ${c}" data-a="${a.code}"><svg class="ch" viewBox="0 0 100 100"><use href="#c-${t}"/></svg>${a.prop?Mn.prop(a.prop,'sp',''):''}</div>`:`<div class="tgt" data-a="${a.code}"><i></i></div>`);el=$(`[data-a="${a.code}"]`,l)}
   el.style.left=x+'%';el.style.top=y+'%';if(a.hero&&Board.sq[a.sq])Board.sq[a.sq].classList.add('starsq')}},

 // ---- the battle map: numbered markers where the moves land ----
 mark(m,ply,faint){const l=this.lay('bmap'),n=Math.floor(ply/2)+1,[x,y]=this.pct(m.to),k=$$(`[data-s="${m.to}"]`,l).length;
  l.insertAdjacentHTML('beforeend',`<b class="mk ${m.color===(this.it&&this.it.s)?'me':'them'}${faint?' faint':''}" data-s="${m.to}" data-p="${ply}" style="left:${x+k*3.4}%;top:${y}%">${n}</b>`)},
 unmap(){$$('.bmap',Board.wrap).forEach(e=>e.remove())},
 // first time through a lesson: a faint map of where your own pieces go; after that, from memory
 cue(){this.unmap();if(!this.on()||this.mode!=='o'||!this.it||ST.done.o[M.id])return;this.line.forEach((m,i)=>{if(m.color===this.it.s)this.mark(m,i,true)})},
 played(ply){$$(`.bmap .mk.faint[data-p="${ply}"]`,Board.wrap).forEach(e=>e.remove())},

 // ---- the battle order: the line in phases, under the board ----
 phases(){const L=this.line,ix=L.map((m,i)=>m.cap||m.chk?i:-1).filter(i=>i>=0);
  if(!ix.length){const h=Math.ceil(L.length/2/2)*2;return [['Deploy',0,h],['Set up',h,L.length]].filter(p=>p[2]>p[1])}
  const a=ix[0],b=ix[ix.length-1]+1;return [['Deploy',0,a],['Strike',a,b],['Finish',b,L.length]].filter(p=>p[2]>p[1])},
 brief(){const o=$('#order');if(!o||!this.cast)return;const h=this.cast.find(a=>a.hero),t=this.cast.find(a=>!a.hero),side=this.it.s;
  const who=a=>`${a.code[0]==='w'?'white':'black'} ${NAME[a.code[1].toLowerCase()]}`;
  let html=`<div class="obrief"><b>Your hero</b> ${h?esc(who(h))+(h.prop?' '+Mn.prop(h.prop,'op',''):''):''}${t?` <span class="oarr">→</span> <b>Target</b> ${esc(who(t))}`:''}</div>`;
  if(this.mode==='o'){html+=`<div class="ophases">${this.phases().map(([nm,a,b])=>{const mine=this.line.slice(a,b).filter(m=>m.color===side).length;return `<div class="oph"><i>${nm}<small>${mine} move${mine===1?'':'s'}</small></i><span>${this.line.slice(a,b).map((m,k)=>`<em class="oc ${m.color===side?'me':'them'}" data-p="${a+k}">${(a+k)%2===0?Math.floor((a+k)/2)+1+'.':''}${esc(m.san)}</em>`).join('')}</span></div>`}).join('')}</div>`}
  else if(this.mode==='p'&&this.it.beats)html+=`<div class="ophases">${this.it.beats.map((b,i)=>`<div class="oph"><i>Step ${i+1}</i><span><em class="oc me" style="white-space:normal">${esc(b)}</em></span></div>`).join('')}</div>`;
  o.innerHTML=html;o.hidden=false;this.at(-1)},
 // which move we are on; hide your moves you have not played yet when you are practising
 at(ply,hide){const o=$('#order');if(!o)return;$$('.oc[data-p]',o).forEach(e=>{const p=+e.dataset.p;e.classList.toggle('now',p===ply);e.classList.toggle('done',p<ply);const h=hide&&e.classList.contains('me')&&p>ply;e.classList.toggle('hid',h)});const n=$('.oc.now',o)||$('.oc.hid',o),bx=$('.ophases',o);if(n&&bx){const ph=n.closest('.oph');bx.scrollLeft=Math.max(0,ph.offsetLeft-bx.offsetLeft-8)}}
};
// every move: follow the cast; story moves also glow, leave a numbered marker and move the order strip
{const t0=told;told=function(fen,m,prev,o){const r=t0(fen,m,prev,o);try{Scene.follow(m);const ply=G.history().length-1;
  if(o&&o.talk){Scene.play(m);if(Scene.on())Scene.mark(m,ply);Scene.at(ply)}
  else if(M===Modes.lesson&&M.phase==='play'){Scene.played(ply);Scene.at(ply,true)}}catch(e){}return r}}
{const f0=Board.fx.bind(Board);Board.fx=function(n,ms){if(n==='rumble'){Scene.clear();Scene.unmap()}if(n==='twist'){Scene.curtains();setTimeout(()=>{try{Scene.setup()}catch(e){}},ms*.6)}return f0(n,ms)}}
{const r0=Board.render.bind(Board);Board.render=function(){r0();if(!G||!G.history().length){Scene.clear();Scene.reset()}if(Scene.cast)Scene.draw()}}
{const c0=Board.clear.bind(Board);Board.clear=function(){const r=c0();Scene.drop();Scene.clear();return r}}
// the lesson's watch and practice: set the cast, clear the old map, hide your moves for the recall run
{const L=Modes.lesson,w0=L.watch,p0=L.practice;
 L.watch=async function(t){try{Scene.setup();Scene.unmap();Scene.at(-1)}catch(e){}return w0.call(this,t)};
 L.practice=function(t){const r=p0.call(this,t);try{Scene.setup();Scene.reset();Scene.cue();Scene.at(-1,true)}catch(e){}return r}}
{const E=Modes.ending,d0=E.demo,p0=E.practice;E.demo=async function(t){try{Scene.setup();Scene.unmap()}catch(e){}return d0.call(this,t)};E.practice=function(t){const r=p0.call(this,t);try{Scene.setup();Scene.reset();Scene.unmap()}catch(e){}return r}}
// the middlegame plans are told with ghost pieces: glowing path and a numbered marker for each step
{const g0=Board.ghost.bind(Board);Board.ghost=function(code,from,to){const r=g0(code,from,to);try{if(M===Modes.plan&&M.phase==='demo'&&M.it){Scene.setup();const pc=code[1].toLowerCase(),m={from,to,piece:pc,color:code[0],flags:'',san:''},i=M.it.ghost.findIndex(u=>u.slice(0,2)===from&&u.slice(2,4)===to);Scene.play(m);if(Scene.on())Scene.mark(m,i*2+(code[0]===M.it.s?0:1));const st=$$('#order .oc',document),j=Math.min(M.it.beats.length-1,Math.floor(i*M.it.beats.length/Math.max(M.it.ghost.length,M.it.beats.length)));st.forEach((e,k)=>e.classList.toggle('now',k===j));const bx=$('#order .ophases'),ph=st[j]&&st[j].closest('.oph');if(bx&&ph)bx.scrollLeft=Math.max(0,ph.offsetLeft-bx.offsetLeft-8)}}catch(e){}return r}}
{const P=Modes.plan,e0=P.enter;P.enter=async function(a,t){const r=await e0.call(this,a,t);try{if(t===RUN){Scene.setup();setTimeout(()=>{if(t===RUN&&M===Modes.plan&&M.phase==='play'){if(ST.done.p[M.id])Scene.unmap();else $$('.bmap .mk',Board.wrap).forEach(e=>e.classList.add('faint'))}},1200)}}catch(e){}return r}}

// ===== the opening scene: the board spins down, the pieces fall, the table shakes =====
const HP={wF:240,wN:330,yF:520,yN:880,cx:800};HP.yH=(HP.yF-HP.yN*HP.wF/HP.wN)/(1-HP.wF/HP.wN);
function hproj(X,Y,Z){const v=(4-Y)/8,w=1/((1-v)/HP.wF+v/HP.wN),u=w/4;return {x:HP.cx+X*u,y:HP.yH+(HP.yN-HP.yH)*w/HP.wN-(Z||0)*u*.78,u}}
const Hero={cv:null,ctx:null,img:{},ready:false,raf:0,t0:0,played:false,vis:false,drops:null,
 init(){this.cv=$('#hcv');this.ctx=this.cv.getContext('2d');let n=0;const names=['wK','wQ','wR','wB','wN','wP','bK','bQ','bR','bB','bN','bP'];
  names.push('wl','wd');names.forEach(k=>{const i=new Image();i.onload=i.onerror=()=>{if(++n===names.length){this.ready=true;if(this.vis){if(this.played||calm())this.frame(99);else this.play()}}};i.src=k==='wl'?'img/wood-l.jpg':k==='wd'?'img/wood-d.jpg':'img/p/'+k+'.svg';this.img[k]=i});
  window.addEventListener('resize',()=>{if(this.vis&&!this.raf)this.frame(99)});
  const back='rnbqkbnr';this.drops=[];for(let r=7;r>=0;r--)for(let f=0;f<8;f++){let k=null;if(r===7)k='b'+back[f].toUpperCase();else if(r===6)k='bP';else if(r===1)k='wP';else if(r===0)k='w'+back[f].toUpperCase();if(k)this.drops.push({k,X:f-3.5,Y:r-3.5})}
  this.drops.forEach((d,i)=>{d.t=1.95+((i*7)%32)*.085;d.h=13+((i*5)%7)}) },
 show(){this.vis=true;if(!this.ready)return;if(this.played||calm())this.frame(99);else this.play()},
 hide(){this.vis=false;cancelAnimationFrame(this.raf);this.raf=0;clearTimeout(this.pt);const hb=$('#hero');if(hb.classList.contains('preroll')){hb.classList.remove('preroll');hb.onclick=null;this.frame(99)}},
 play(sound){if(!this.ready)return;cancelAnimationFrame(this.raf);clearTimeout(this.pt);this.raf=0;this.played=true;this.snd=!!sound;this.fired={};const hb=$('#hero');hb.classList.remove('preroll');if(calm()){this.frame(99);return}
  // two comic panels first: the sign on the Strand, then the plaque on the old board
  this.frame(-1);void hb.offsetWidth;hb.classList.add('preroll');if(this.snd){SFX.pop();setTimeout(()=>{if(hb.classList.contains('preroll'))SFX.pop()},2350)}
  const start=()=>{clearTimeout(this.pt);hb.classList.remove('preroll');hb.onclick=null;if(!this.vis){this.frame(99);return}this.t0=performance.now();const step=now=>{const t=(now-this.t0)/1000;this.frame(t);if(t<5.6&&this.vis)this.raf=requestAnimationFrame(step);else{this.raf=0;this.frame(99)}};this.raf=requestAnimationFrame(step)};
  this.pt=setTimeout(start,4650);hb.onclick=e=>{if(!e.target.closest('button'))start()}},
 fit(){const cv=this.cv,r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const s=Math.max(w/1600,h/1000);this.ctx.setTransform(s,0,0,s,(w-1600*s)/2,(h-1000*s)/2)},
 once(k,fn){if(!this.fired[k]){this.fired[k]=1;fn()}},
 board(c){const q=(a,b,d,e,fill,stroke,lw)=>{c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||2;c.lineJoin='round';c.stroke()}},P=hproj;
  q(P(-4.62,4.62),P(4.62,4.62),P(4.62,-4.62,-.32),P(-4.62,-4.62,-.32),'#1c0f08','#000',5);q(P(-4.62,4.62),P(4.62,4.62),P(4.62,-4.62),P(-4.62,-4.62),'#5a3219','#000',4);q(P(-4.1,4.1),P(4.1,4.1),P(4.1,-4.1),P(-4.1,-4.1),'#140c08',null);
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){const a=P(f-4,r-3),b=P(f-3,r-3),d=P(f-3,r-4),e=P(f-4,r-4),light=(f+r)%2===1,im=this.img[light?'wl':'wd'];
   if(im&&im.naturalWidth){c.save();c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.closePath();c.clip();const i=r*8+f,n=im.naturalWidth/6;c.drawImage(im,(i*7%6)*n*.83,((i*5+3)%6)*n*.83,n,n,e.x-1,a.y-1,d.x-e.x+2,e.y-a.y+2);c.restore()}else q(a,b,d,e,light?'#d09a58':'#3a2518',null)}
  q(P(-4,4),P(4,4),P(4,-4),P(-4,-4),null,'#000',3)},
 piece(c,d,Z,sq,rot){const p=hproj(d.X,d.Y,Z),g=hproj(d.X,d.Y,0),sz=p.u*1.22,im=this.img[d.k];c.fillStyle='rgba(0,0,0,'+Math.max(.08,.36-Z*.03)+')';c.beginPath();c.ellipse(g.x,g.y+g.u*.06,g.u*.36*(1+Z*.04),g.u*.15,0,0,7);c.fill();
  if(im&&im.naturalWidth){const sy=sq||1;if(d.k[0]==='b'){c.shadowColor='#f6ead0';c.shadowBlur=p.u*.07}if(rot){c.save();c.translate(p.x,p.y-sz*.4);c.rotate(rot);c.drawImage(im,-sz/2,-sz*.46,sz,sz);c.restore()}else c.drawImage(im,p.x-sz/2,p.y-sz*.86*sy,sz,sz*sy);c.shadowBlur=0}},
 frame(t){this.fit();const c=this.ctx,w=this.cv.width,h=this.cv.height;c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.restore();if(t<0)return;const land=1.7,ctr=hproj(0,0,0);
  if(t<land){const k=t/land,e=k*k,dy=-(1-e)*1150,rot=(1-k)*(1-k)*9.5,flip=Math.cos((1-k)*(1-k)*11),s=.42+.58*e;c.save();c.translate(ctr.x,ctr.y+dy);c.rotate(rot);c.scale(s,s*(Math.abs(flip)*.8+.2));c.translate(-ctr.x,-ctr.y);this.board(c);c.restore();
   c.strokeStyle='rgba(255,240,210,.5)';c.lineWidth=5;c.lineCap='round';for(let i=0;i<7;i++){const x=ctr.x-300+i*100,l=140+((i*53)%120);c.beginPath();c.moveTo(x,ctr.y+dy-240-l);c.lineTo(x,ctr.y+dy-240);c.stroke()}return}
  this.once('thud',()=>{if(this.snd){SFX.thud();hap([60,30,90])}const hb=$('#hero');hb.classList.remove('shake');void hb.offsetWidth;hb.classList.add('shake')});
  this.board(c);
  if(t<land+.75){const k=(t-land)/.75;c.save();c.translate(ctr.x,ctr.y-150-k*40);c.rotate(-.12);c.globalAlpha=Math.min(1,(1-k)*3);const sc=.55+Math.min(1,k*5)*.5;c.scale(sc,sc);c.font='140px Bangers, Impact, sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=18;c.strokeStyle='#000';c.strokeText('THUD!',0,0);c.fillStyle='#f2b830';c.fillText('THUD!',0,0);c.restore()}
  for(const d of this.drops){const a=t-d.t;if(a<0)continue;const T=.5;let Z=0,sq=1;
   if(a<T){Z=d.h*(1-(a/T)*(a/T));const p=hproj(d.X,d.Y,Z);c.strokeStyle='rgba(255,240,210,.55)';c.lineWidth=p.u*.07;c.lineCap='round';for(const o of [-.3,0,.3]){c.beginPath();c.moveTo(p.x+o*p.u,p.y-p.u*1.2);c.lineTo(p.x+o*p.u,p.y-p.u*(2.4+Math.abs(o)*2));c.stroke()}}
   else{const b=a-T;this.once('p'+d.X+d.Y,()=>{if(this.snd){noise(.05,.35,1500,1.2,0,'bandpass');tone(130+d.Y*8,.07,'sine',.18)}});if(b<.3){const k=b/.3;Z=.55*4*k*(1-k);sq=1-.16*Math.max(0,1-k*6)}else if(b<.48){const k=(b-.3)/.18;Z=.16*4*k*(1-k)}}
   if(a>=T&&a<T+.34){const k=(a-T)/.34,g=hproj(d.X,d.Y,0);c.fillStyle='rgba(246,234,208,'+(.55*(1-k))+')';for(let i=0;i<6;i++){const an=i*1.047+d.X;c.beginPath();c.ellipse(g.x+Math.cos(an)*g.u*(.3+k*.5),g.y+Math.sin(an)*g.u*(.12+k*.2),g.u*.09*(1+k),g.u*.06*(1+k),0,0,7);c.fill()}}
   this.piece(c,d,Z,sq,a<T?(1-a/T)*(1-a/T)*(d.X>0?1.5:-1.5):0)}}
};

// ===== photo to position: you mark the four corners, it reads the squares, you check the result =====
const Vision={im:null,pts:null,sc:1,whiteBottom:true,tpl:null,
 snap(){if(calm()){this.open();return}if($('.snap'))return;const d=document.createElement('div');d.className='snap';d.setAttribute('aria-hidden','true');
  d.innerHTML='<div class="fl"></div><div class="cam"><div class="pola"><i></i></div><svg viewBox="0 0 200 160"><g stroke="#140c08" stroke-width="5" stroke-linejoin="round"><rect x="62" y="6" width="50" height="28" rx="6" fill="#4a4440"/><rect x="8" y="26" width="184" height="126" rx="18" fill="#8f2b25"/><rect x="8" y="56" width="184" height="20" fill="#e3aa3c" stroke-width="4"/><rect x="142" y="34" width="36" height="15" rx="4" fill="#fff3c9" stroke-width="4"/><circle cx="34" cy="42" r="8" fill="#e3aa3c" stroke-width="4"/><circle cx="100" cy="98" r="46" fill="#2b2622"/><circle cx="100" cy="98" r="33" fill="#9fd3ff"/><circle cx="100" cy="98" r="33" fill="#140c08" class="iris"/><circle cx="100" cy="98" r="12" fill="#140c08"/></g><circle cx="88" cy="86" r="7" fill="#fff" opacity=".85"/></svg></div><b class="clk">CLICK!</b>';
  document.body.appendChild(d);SFX.whoosh();setTimeout(()=>{noise(.03,.7,3200,2,0,'bandpass');tone(1700,.03,'square',.08);noise(.06,.5,900,1,.07,'bandpass');hap([15,40,25])},440);setTimeout(()=>{d.remove();this.open()},1260)},
 open(){Sheet.open('Photo of a board',`<p class="note">Take a picture of a chess diagram or of a real board from straight above, or upload one you already have. It becomes a position on the map, and you check it first.</p><div class="row"><label class="btn" for="vcam">${ic('camera')}Take a photo</label><label class="btn plain" for="vfile">Upload a picture</label><input type="file" id="vcam" accept="image/*" capture="environment" class="sr"><input type="file" id="vfile" accept="image/*" class="sr"></div><canvas id="vis" hidden></canvas><p class="note" id="vhelp" hidden>Drag the four dots on to the corners of the board.</p><div class="row" id="vrow" hidden><button type="button" class="btn plain" data-a="side">White at the bottom</button><button type="button" class="btn" data-a="read">Read the board</button></div>`,b=>{
  const pick=e=>{const f=e.target.files&&e.target.files[0];if(f)this.load(URL.createObjectURL(f))};$('#vfile',b).onchange=pick;$('#vcam',b).onchange=pick;
  b.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.a==='side'){this.whiteBottom=!this.whiteBottom;x.textContent=(this.whiteBottom?'White':'Black')+' at the bottom'}else if(x.dataset.a==='read')this.read()}})},
 load(url){const im=new Image();im.onload=()=>{this.im=im;const cv=$('#vis');if(!cv)return;const W=Math.min(900,im.naturalWidth),H=Math.round(W*im.naturalHeight/im.naturalWidth);cv.width=W;cv.height=H;cv.hidden=false;$('#vhelp').hidden=false;$('#vrow').hidden=false;
   const g=this.guess(W,H),m=Math.min(W,H)*.06;this.pts=g||[[m,m],[W-m,m],[W-m,H-m],[m,H-m]];this.draw();this.bind(cv)};im.onerror=()=>toast('That picture could not be opened.');im.src=url},
 // a tight crop of a diagram often fills the picture: start with the corners at the edges of the non-blank area
 guess(W,H){try{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(this.im,0,0,W,H);const d=x.getImageData(0,0,W,H).data,bg=[d[0],d[1],d[2]],diff=i=>Math.abs(d[i]-bg[0])+Math.abs(d[i+1]-bg[1])+Math.abs(d[i+2]-bg[2])>60;let x0=W,x1=0,y0=H,y1=0;
   for(let y=0;y<H;y+=3)for(let xx=0;xx<W;xx+=3)if(diff((y*W+xx)*4)){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}
   if(x1-x0<W*.3||y1-y0<H*.3||(x0<4&&y0<4&&x1>W-5&&y1>H-5))return null;return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]]}catch(e){return null}},
 draw(){const cv=$('#vis');if(!cv)return;const c=cv.getContext('2d'),p=this.pts;c.drawImage(this.im,0,0,cv.width,cv.height);c.lineWidth=Math.max(3,cv.width/200);c.strokeStyle='#3f98f5';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.stroke();
  const r=Math.max(12,cv.width/34);p.forEach(q=>{c.beginPath();c.arc(q[0],q[1],r,0,7);c.fillStyle='rgba(63,152,245,.45)';c.fill();c.strokeStyle='#fff';c.stroke()})},
 bind(cv){let k=-1;const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.onpointerdown=e=>{const q=pos(e);let best=1e9;this.pts.forEach((p,i)=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<best){best=d;k=i}});if(best>cv.width*.25)k=-1;else{try{cv.setPointerCapture(e.pointerId)}catch(_){}}e.preventDefault()};
  cv.onpointermove=e=>{if(k<0)return;const q=pos(e);this.pts[k]=[Math.max(0,Math.min(cv.width,q[0])),Math.max(0,Math.min(cv.height,q[1]))];this.draw()};cv.onpointerup=cv.onpointercancel=()=>{k=-1}},
 // the 3x3 matrix that carries the unit square on to the four marked corners
 homog(p){const [x0,y0]=p[0],[x1,y1]=p[1],[x2,y2]=p[2],[x3,y3]=p[3],dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,den=dx1*dy2-dx2*dy1||1e-9,g=(dx3*dy2-dx2*dy3)/den,h=(dx1*dy3-dx3*dy1)/den;
  return [x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h]},
 warp(N){const cv=document.createElement('canvas');cv.width=$('#vis').width;cv.height=$('#vis').height;const c=cv.getContext('2d');c.drawImage(this.im,0,0,cv.width,cv.height);const src=c.getImageData(0,0,cv.width,cv.height),d=src.data,W=cv.width,H=cv.height,M=this.homog(this.pts),out=new Uint8Array(N*N);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=(i+.5)/N,v=(j+.5)/N,w=M[6]*u+M[7]*v+1,x=Math.max(0,Math.min(W-1,Math.round((M[0]*u+M[1]*v+M[2])/w))),y=Math.max(0,Math.min(H-1,Math.round((M[3]*u+M[4]*v+M[5])/w))),k=(y*W+x)*4;out[j*N+i]=(d[k]*299+d[k+1]*587+d[k+2]*114)/1000}
  return out},
 // each square is compared with the twelve pieces drawn on a light and on a dark square (brightness and contrast do not matter)
 patch(px,C,x0,y0){const n=24,out=new Float32Array(n*n),m=C*.08,st=(C-2*m)/n;let sum=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=px(Math.round(x0+m+(i+.5)*st),Math.round(y0+m+(j+.5)*st));out[j*n+i]=v;sum+=v}
  const mean=sum/(n*n);let sd=0;for(let i=0;i<out.length;i++){out[i]-=mean;sd+=out[i]*out[i]}sd=Math.sqrt(sd)||1;for(let i=0;i<out.length;i++)out[i]/=sd;return out},
 templates(){if(this.tpl)return this.tpl;const C=60,T=[],c=document.createElement('canvas');c.width=c.height=C;const x=c.getContext('2d',{willReadFrequently:true});
  for(const col of ['w','b'])for(const t of ['K','Q','R','B','N','P']){const im=Hero.img[col+t];if(!im||!im.naturalWidth)continue;for(const bg of ['#f0d9b5','#b58863','#ffffff','#769656','#d09a58','#3a2518']){x.fillStyle=bg;x.fillRect(0,0,C,C);if(col==='b'&&bg==='#3a2518'){x.shadowColor='#f6ead0';x.shadowBlur=2.4;x.drawImage(im,0,0,C,C)}x.drawImage(im,0,0,C,C);x.shadowBlur=0;const d=x.getImageData(0,0,C,C).data;T.push({col,t,v:this.patch((a,b)=>(d[(b*C+a)*4]*299+d[(b*C+a)*4+1]*587+d[(b*C+a)*4+2]*114)/1000,C,0,0)})}}
  return this.tpl=T},
 read(){if(!this.im)return;const N=480,C=N/8,g=this.warp(N),px=(x,y)=>g[Math.min(N-1,y)*N+Math.min(N-1,x)],T=this.templates(),found=[];
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){const x0=f*C,y0=r*C,cs=[];for(const [a,b] of [[C*.3,3],[C*.6,3],[3,C*.45],[C-9,C*.45],[C*.3,C-9],[C*.6,C-9]])for(let y=0;y<6;y++)for(let x=0;x<6;x++)cs.push(px(Math.round(x0+a+x),Math.round(y0+b+y)));cs.sort((a,b)=>a-b);const bg=cs[cs.length>>1];
   let diff=0,dark=0,bright=0,n=0;for(let y=9;y<C-9;y++)for(let x=9;x<C-9;x++){const v=px(x0+x,y0+y);n++;if(Math.abs(v-bg)>38)diff++;if(v<bg-38&&v<105)dark++;if(v>bg+80)bright++}
   if(diff/n<.04)continue;const v=this.patch(px,C,x0,y0);let best=-1,hit=null;for(const t of T){let s=0;for(let i=0;i<v.length;i++)s+=v[i]*t.v[i];if(s>best){best=s;hit=t}}
   if(diff/n<.1&&best<.55)continue;const sure=best>=.5&&hit;found.push({f,r,col:sure?hit.col:(bg<90?(bright/n>.2?'w':'b'):(dark/n>.25?'b':'w')),type:sure?hit.t:null})}
  if(found.length<2||found.length>32){toast(found.length?'That does not look like a chess position. Check the four corners.':'No pieces found. Check the four corners.',4500);return}
  const g2=new Chess();g2.clear();const home='RNBQKBNR';let sure=0;
  for(const p of found){const file=this.whiteBottom?p.f:7-p.f,rank=this.whiteBottom?8-p.r:p.r+1,s=FILES[file]+rank;let t=p.type;if(t)sure++;else t=(rank===(p.col==='w'?1:8))?home[file]:'P';if(t==='P'&&(rank===1||rank===8))t='R';
   if(!g2.put({type:t.toLowerCase(),color:p.col},s))g2.put({type:'q',color:p.col},s)}
  use('photo');Sheet.close();go('setup',{fen:g2.fen().split(' ')[0]+' w - - 0 1'});toast(`I placed ${found.length} pieces${sure<found.length?', and guessed the kind for '+(found.length-sure):''}. Check each one, fix any that are wrong, then tap Done.`,7000)}
};

// ===== start =====
async function boot(){
 const b=document.body;b.classList.toggle('easy',!!S.easy);b.classList.toggle('big',!!S.big);b.classList.toggle('calm',!S.story);
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();UI.deferred=e});
 let unlocked=false;const unlock=()=>{const c=ac();if(unlocked)return;if(c&&c.state==='running')unlocked=true;try{const a=Reader.au;if(a&&a.paused&&!Reader.on&&!Reader.single){a.src=SIL;const p=a.play();if(p&&p.then)p.then(()=>{if(a.src===SIL)a.pause()}).catch(()=>{})}}catch(e){}if(M)Voice.warm()};
 ['pointerdown','pointerup','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));
 try{await Promise.all([loadData(),Voice.init(),Reader.init()])}catch(e){$('#hcap').innerHTML='The lessons could not be loaded. Check the connection. <button type="button" class="btn" onclick="location.reload()">Try again</button>';return}
 Board.init();Hero.init();UI.init();Mn.init();Wire.init();Wire2.init();Lichess.finish();
 // coming back from the lock screen or another app: wake the sound, and never let one failed step end a lesson without a word
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)ac()});
 let lastErr=0;const oops=e=>{const r=e&&e.reason;if(r&&(r.name==='AbortError'||r.name==='NotAllowedError'))return;const now=Date.now();if(now-lastErr<8000)return;lastErr=now;try{console.error(r||(e&&(e.error||e.message)))}catch(_){}toast('That did not load properly. Tap Replay, or pick another lesson.',5000)};
 window.addEventListener('unhandledrejection',oops);window.addEventListener('error',e=>{if(e&&e.message&&!/ResizeObserver|Script error/.test(e.message))oops(e)});
 if(!UI.hash(location.hash))UI.screen('story','story');
 window.addEventListener('hashchange',()=>UI.hash(location.hash));
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
 if(/[?&]test/.test(location.search))window.__gd={get G(){return G},get M(){return M},get ST(){return ST},get DATA(){return DATA},go,speed(v){SPD=v},mvU,uci,Board,Engine,UI,Modes,Voice,Reader,Story,Vision,explain,parseSpoken,Web,Lichess,Mn,Cool,Describe,GAMES,Cards,BL,Palace,Leaks,Regulars,REG,Table,AD2,Wire,Sheet,Wire2,AD3,Wood,Mates,Missed,Looks,Draw,Comic,Teach,Skel,Night,Plan,After,Drills,Clock,Scout,Daily,Letter,Live,MORE,get Tour(){return typeof Tour==='undefined'?null:Tour},get S(){return S}};
}
boot();

})();
