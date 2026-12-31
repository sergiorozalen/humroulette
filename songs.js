// The songs. Edit freely: the game reads whatever is here.
// Each "#" line sets the group for the songs under it: language (en, es, xx for tunes with no words) and era (old: before 1980, mid: 80s and 90s, new: 2000 on, screen: film, TV and games).
// Then one song per line: YouTube id | title | artist. The video must allow being played on other sites. Anything in brackets is left out of the word count.
const SONGS = `
#en old
xFrGuyw1V8s|Dancing Queen|ABBA
unfzfe8f9NI|Mamma Mia|ABBA
Sj_9CiNkkn4|Waterloo|ABBA
XEjLoHdbVeE|Gimme! Gimme! Gimme!|ABBA
92cwKCU8Z5c|The Winner Takes It All|ABBA
fJ9rUzIMcZQ|Bohemian Rhapsody|Queen
-tJYN-eG1zk|We Will Rock You|Queen
04854XqcfCY|We Are the Champions|Queen
HgzGwKwLmgM|Don't Stop Me Now|Queen
kijpcUv-b8M|Somebody to Love|Queen
A_MjCqQoLLA|Hey Jude|The Beatles
QDYfEBY9NM4|Let It Be|The Beatles
NrgmdOz227I|Yesterday|The Beatles
KQetemT1sWc|Here Comes the Sun|The Beatles
b-VAxGJdJeQ|Twist and Shout|The Beatles
_7xMfIp-irg|All You Need Is Love|The Beatles
m2uTFF_3MaA|Yellow Submarine|The Beatles
2Q_ZzBGPdqE|Help!|The Beatles
fNFzfwLM72c|Stayin' Alive|Bee Gees
XpqqjU7u5Yc|How Deep Is Your Love|Bee Gees
YkgkThdzX-8|Imagine|John Lennon
GlPlfCy1urI|Your Song|Elton John
DtVBCG6ThDk|Rocket Man|Elton John
6dYWe1c3OyU|I Will Survive|Gloria Gaynor
CS9OO0S5w2k|Y.M.C.A.|Village People
16y1AkoZkmQ|Rasputin|Boney M.
1vhFnTjia_I|Sweet Caroline|Neil Diamond
vGJTaP6anOU|Can't Help Falling in Love|Elvis Presley
gj0Rz-uP4Mk|Jailhouse Rock|Elvis Presley
SBmAPYkPeYU|Suspicious Minds|Elvis Presley
09839DpTctU|Hotel California|Eagles
QkF3oxziUI4|Stairway to Heaven|Led Zeppelin
nrIPxlFzDi0|(I Can't Get No) Satisfaction|The Rolling Stones
O4irXQhgMqg|Paint It Black|The Rolling Stones
HNBCVM4KbUM|Three Little Birds|Bob Marley
69RdQFDuYPI|Is This Love|Bob Marley
4fWyzwo1xg0|The Sound of Silence|Simon & Garfunkel
0CFuCYNx-1g|Superstition|Stevie Wonder
WGU_4-5RaxU|Heart of Glass|Blondie
Gs069dndIYk|September|Earth, Wind & Fire
mrZRURcb1cM|Dreams|Fleetwood Mac
rBrd_3VMC3c|What a Wonderful World|Louis Armstrong
qQzdAsjWGPg|My Way|Frank Sinatra
le1QF3uoQNg|New York, New York|Frank Sinatra
hwZNL7QVJjE|Stand by Me|Ben E. King
u1V8YRJnr4Q|Have You Ever Seen the Rain|Creedence Clearwater Revival
HrxX9TBj2zY|Another Brick in the Wall|Pink Floyd
l482T0yNkeo|Highway to Hell|AC/DC
Q2FzZSBD5LE|Smoke on the Water|Deep Purple
#es old
maEVfX9zRIE|Un beso y una flor|Nino Bravo
IpPVOFk4i6Q|Libre|Nino Bravo
b7CXIy2bQ-A|Vivir así es morir de amor|Camilo Sesto
k3o2i9Q1AOg|Eres tú|Mocedades
GhIs2AyODMA|Mi gran noche|Raphael
ZEF4NCIfbR8|Y viva España|Manolo Escobar
eIuxY1TsjuM|Borriquito|Peret
f7JzWQiBx5I|Paquito el chocolatero|Gustavo Pascual
J9l57MB5pdc|Hay que venir al sur|Raffaella Carrà
av44ve-C2Ag|Se acabó|María Jiménez
#en mid
djV11Xbc914|Take On Me|a-ha
FTQbiNvZqaY|Africa|Toto
Zi_XLOBDo_Y|Billie Jean|Michael Jackson
oRdxUFDoQe0|Beat It|Michael Jackson
sOnqjkJTMaA|Thriller|Michael Jackson
dQw4w9WgXcQ|Never Gonna Give You Up|Rick Astley
btPJPFnesV4|Eye of the Tiger|Survivor
9jK-NcRmVcw|The Final Countdown|Europe
lDK9QqIzhwk|Livin' on a Prayer|Bon Jovi
1k8craCGpgs|Don't Stop Believin'|Journey
eH3giaIzONA|I Wanna Dance with Somebody|Whitney Houston
3JWTaaS7LdU|I Will Always Love You|Whitney Houston
PIb6AZdTr-A|Girls Just Want to Have Fun|Cyndi Lauper
VdQY7BusJNU|Time After Time|Cyndi Lauper
79fzeNUqQbQ|Like a Prayer|Madonna
zpzdgmqIHOQ|La Isla Bonita|Madonna
6p-lDYPR2P8|Material Girl|Madonna
pIgZ7gMze7A|Wake Me Up Before You Go-Go|Wham!
E8gmARGvPlI|Last Christmas|Wham!
izGwDsrQ1eQ|Careless Whisper|George Michael
OMOGaugKpzs|Every Breath You Take|The Police
3T1c7GkzRQQ|Roxanne|The Police
qeMFqkcPYcg|Sweet Dreams|Eurythmics
lcOxhH8N3Bo|Total Eclipse of the Heart|Bonnie Tyler
bWcASV2sey0|Holding Out for a Hero|Bonnie Tyler
YkADj0TPrJA|In the Air Tonight|Phil Collins
1w7OgIMMRc4|Sweet Child o' Mine|Guns N' Roses
hTWKbfoikeg|Smells Like Teen Spirit|Nirvana
bx1Bh8ZvH84|Wonderwall|Oasis
cmpRLQZkTb8|Don't Look Back in Anger|Oasis
gJLIiF15wjQ|Wannabe|Spice Girls
4fndeDfaWCg|I Want It That Way|Backstreet Boys
C-u5WLJ9Yk4|...Baby One More Time|Britney Spears
ZyhrYis509A|Barbie Girl|Aqua
nZXRV4MezEw|Believe|Cher
xwtdhWltSIg|Losing My Religion|R.E.M.
6Ejga4kJUts|Zombie|The Cranberries
TR3Vdo5etCQ|Don't Speak|No Doubt
6NXnxTNIWkc|What's Up?|4 Non Blondes
HEXWRTEbj1I|What Is Love|Haddaway
68ugkg9RePc|Blue (Da Ba Dee)|Eiffel 65
EK_LN3XEcnw|Mambo No. 5|Lou Bega
XFkzRNyygfk|Creep|Radiohead
tAGnKpE4NCI|Nothing Else Matters|Metallica
v2AC41dglnM|Thunderstruck|AC/DC
pAgnJDJN4VA|Back in Black|AC/DC
ujNeHIo7oTE|With or Without You|U2
f4Mc-NYPHaQ|I Want to Break Free|Queen
azdwsXLmrHE|Radio Ga Ga|Queen
rY0WxgSXdEE|Another One Bites the Dust|Queen
ZHwVBirqD2s|I'm Still Standing|Elton John
k2C5TjS2sh4|It Must Have Been Love|Roxette
n4RjJKxsamQ|Wind of Change|Scorpions
VV1XWJN3nJo|Torn|Natalie Imbruglia
wp43OdtAAkM|Running Up That Hill|Kate Bush
#es mid
zWaymcVmJ-A|Macarena|Los del Río
nLAWPrCUQQ0|La Bamba|Los Lobos
OwGG5fX7bxY|Hijo de la luna|Mecano
wVSA2CEIQ7U|Mujer contra mujer|Mecano
GUh7PjiZDSg|Me colé en una fiesta|Mecano
STnpL1COEyI|Un año más|Mecano
2uQhdDtdXg0|A quién le importa|Alaska y Dinarama
IWeyp0tpClQ|Ni tú ni nadie|Alaska y Dinarama
zzIOxHIZEis|Devuélveme a mi chica|Hombres G
8gLUhCTvZco|Voy a pasármelo bien|Hombres G
SzimletXB7M|Entre dos tierras|Héroes del Silencio
BUKHMGiW_rY|Sin documentos|Los Rodríguez
2pRmTJjBr6c|La chica de ayer|Nacha Pop
G8yKzRSpT2s|Déjame|Los Secretos
Y2SwrG5qHEE|Lobo hombre en París|La Unión
LyCQvyrZzW0|Escuela de calor|Radio Futura
K1rKj6XMt4Q|Resistiré|Dúo Dinámico
cozRkjztWBQ|La culpa fue del cha-cha-chá|Gabinete Caligari
E8XRN9fpm-0|Aquí no hay playa|The Refrescos
-d3mZmP_me4|Chiquilla|Seguridad Social
r2g0pM3PMNQ|La flaca|Jarabe de Palo
UCF9oHXhDMU|Flaca|Andrés Calamaro
ZMUqIoDtSwc|Corazón partío|Alejandro Sanz
w-isTDv6hq0|Bamboléo|Gipsy Kings
NHGde2dy3E8|Yo no te pido la luna|Sergio Dalma
XE0ecbZ5wGM|La soledad|Laura Pausini
xErS7G3-tCQ|Sobreviviré|Mónica Naranjo
KJ2sDvWoQR0|Partiendo la pana|Estopa
wECwsE4yNSQ|La raja de tu falda|Estopa
n8F55puGHIs|Livin' la Vida Loca|Ricky Martin
sMvPN3349og|20 de abril|Celtas Cortos
s4wpJlPfd9Q|Sevilla|Miguel Bosé
QlPS16NeBO0|La bomba|King África
cCji0EJX9Jo|La barbacoa|Georgie Dann
AFYJ5axf02o|La vida es un carnaval|Celia Cruz
U_VcW5XAedE|Amigos para siempre|Los Manolos
WPiEbYSF9kE|Suavemente|Elvis Crespo
IYg1OGLn3Hk|Como una ola|Rocío Jurado
teprNzF6J1I|En el muelle de San Blás|Maná
qahBeZB1g54|19 días y 500 noches|Joaquín Sabina
fyWjmlMK8Qg|Por el bulevar de los sueños rotos|Joaquín Sabina
#en new
rYEDA3JcQqw|Rolling in the Deep|Adele
hLQl3WQQoQ0|Someone Like You|Adele
YQHsXMglC9A|Hello|Adele
JGwWNGJdvx8|Shape of You|Ed Sheeran
2Vv-BfVoq4g|Perfect|Ed Sheeran
OPf0YbXqDm0|Uptown Funk|Mark Ronson & Bruno Mars
ZbZSe6N_BXs|Happy|Pharrell Williams
bESGLojNYSo|Poker Face|Lady Gaga
qrO4YZeyl0I|Bad Romance|Lady Gaga
bo_efYhYU2A|Shallow|Lady Gaga & Bradley Cooper
ViwtNLUqkMY|Crazy in Love|Beyoncé
bnVUHWCynig|Halo|Beyoncé
dvgZkm1xWPE|Viva la Vida|Coldplay
yKNxeF4KMsY|Yellow|Coldplay
k4V3Mo61fJM|Fix You|Coldplay
0J2QdDbelmY|Seven Nation Army|The White Stripes
gGdGFtwCNBE|Mr. Brightside|The Killers
8UVNT4wvIGY|Somebody That I Used to Know|Gotye
9bZkp7q19f0|Gangnam Style|PSY
pRpeEdMmmQ0|Waka Waka|Shakira
DUT5rEU6pqM|Hips Don't Lie|Shakira
QGJuMBdaqIw|Firework|Katy Perry
CevxZvSJLk8|Roar|Katy Perry
nfWlot6h_JM|Shake It Off|Taylor Swift
8xg3vE8Ie_E|Love Story|Taylor Swift
b1kbLwvqugk|Anti-Hero|Taylor Swift
fWNaR-rxAic|Call Me Maybe|Carly Rae Jepsen
My2FRPA3Gf8|Wrecking Ball|Miley Cyrus
G7KNmW9a75Y|Flowers|Miley Cyrus
4NRXx6U8ABQ|Blinding Lights|The Weeknd
H5v3kku4y6Q|As It Was|Harry Styles
DyDfgMOUjCI|Bad Guy|Billie Eilish
V9PVRfjEBTI|Birds of a Feather|Billie Eilish
TUVcZfQe-Kw|Levitating|Dua Lipa
k2qgadSvNyU|New Rules|Dua Lipa
IcrbM1l_BoI|Wake Me Up|Avicii
iEPTlhBmwRg|Moves Like Jagger|Maroon 5
uSD4vsh1zDA|I Gotta Feeling|The Black Eyed Peas
PWgvGjAhvIw|Hey Ya!|Outkast
KUmZp8pR1uc|Rehab|Amy Winehouse
TJAfLE39ZZ8|Back to Black|Amy Winehouse
-N4jf6rtyuw|Crazy|Gnarls Barkley
c18441Eh_WE|Can't Get You Out of My Head|Kylie Minogue
CvBfHwUxHIk|Umbrella|Rihanna
lWA2pjMjpBs|Diamonds|Rihanna
7wtfhZwyrcc|Believer|Imagine Dragons
zABLecsR5UE|Someone You Loved|Lewis Capaldi
2vjPBrBU-TM|Chandelier|Sia
LjhCEhWiKXk|Just the Way You Are|Bruno Mars
PVjiKRfKpPI|Take Me to Church|Hozier
450p7goxZqg|All of Me|John Legend
RBumgq5yVrA|Let Her Go|Passenger
zvCBSSwgtg4|Ho Hey|The Lumineers
hT_nvWreIhg|Counting Stars|OneRepublic
eVTXPUF4Oz4|In the End|Linkin Park
3YxaaGgTQYM|Bring Me to Life|Evanescence
Soa3gO7tL-c|Boulevard of Broken Dreams|Green Day
eVli-tstM5E|Espresso|Sabrina Carpenter
ekr2nIex040|APT.|ROSÉ & Bruno Mars
yebNIHKAC4A|Golden (KPop Demon Hunters)|HUNTR/X
oofSnsGkops|You're Beautiful|James Blunt
0CGVgAYJyjk|Grace Kelly|MIKA
q0hyYWKXF0Q|Dance Monkey|Tones and I
QJO3ROT-A4E|What Makes You Beautiful|One Direction
vx2u5uUu3DE|It's My Life|Bon Jovi
FC3y9llDXuM|Teenage Dirtbag|Wheatus
bixuI_GV5I0|Valerie|Mark Ronson & Amy Winehouse
#es new
kJQP7kiw5Fk|Despacito|Luis Fonsi
kRt2sRyup6A|La camisa negra|Juanes
NUsoVlDFqZg|Bailando|Enrique Iglesias
arZZw8NyPq8|Aserejé|Las Ketchup
GuZzuQvv7uc|Torero|Chayanne
vUqYEh5gJ_c|Bulería|David Bisbal
nYnLVWXmRm8|Rosas|La Oreja de Van Gogh
cx5qVmtfayA|La playa|La Oreja de Van Gogh
qcC92ZnhGQY|Sin ti no soy nada|Amaral
nHxam-MQg-o|Zapatillas|El Canto del Loco
GxQjx7FkmNA|Soldadito marinero|Fito & Fitipaldis
eznXJEjvHbk|Caminando por la vida|Melendi
xvVLWSsKjkI|Fiesta pagana|Mägo de Oz
qExd-3oCTl4|Colgando en tus manos|Carlos Baute & Marta Sánchez
rs6Y4kZ8qtw|Me gustas tú|Manu Chao
Nb1VOQRs-Vs|Color esperanza|Diego Torres
YXnjy5YlDwk|Vivir mi vida|Marc Anthony
CCF1_jI8Prk|Gasolina|Daddy Yankee
71sqkgaUncI|Danza Kuduro|Lucenzo & Don Omar
5g2hT4GmAGU|Despechá|Rosalía
ltmO9XQVdSg|Tú me dejaste de querer|C. Tangana
Cr8K88UcO0s|Tití me preguntó|Bad Bunny
CocEMWdc7Ck|Music Sessions 53|Bizarrap & Shakira
-UV0QGLmYys|La bicicleta|Carlos Vives & Shakira
CZ-zGADsFSw|Potra salvaje|Isabel Aaiún
1j_dSNUGU-U|Nochentera|Vicco
yR_9e1yo9uU|Lady Madrid|Pereza
hXI8RQYC36Q|El perdón|Nicky Jam & Enrique Iglesias
QFs3PIZb3js|Propuesta indecente|Romeo Santos
bdOXnTbyk0g|Darte un beso|Prince Royce
90avMgG5NAM|El baile del gorila|Melody
#en screen
q-9kPks0IfE|I'll Be There for You (Friends)|The Rembrandts
L0MK7qz13bU|Let It Go (Frozen)|Idina Menzel
TeQ_TTyLGMs|Do You Want to Build a Snowman? (Frozen)|Kristen Bell
GibiNy4d4gc|Circle of Life (The Lion King)|Carmen Twillie
nbY_aP-alkw|Hakuna Matata (The Lion King)|Nathan Lane
bvWRMAU6V-c|We Don't Talk About Bruno (Encanto)|The cast of Encanto
GC_mV1IpjWA|Under the Sea (The Little Mermaid)|Samuel E. Wright
eitDnP0_83k|A Whole New World (Aladdin)|Mena Massoud & Naomi Scott
cPAbx5kgCJo|How Far I'll Go (Moana)|Auli'i Cravalho
Fe93CLbHjxQ|Ghostbusters|Ray Parker Jr.
4BQLE_RrTSU|(I've Had) The Time of My Life (Dirty Dancing)|Bill Medley & Jennifer Warnes
ltrMfT4Qz5Y|Footloose|Kenny Loggins
DeumyOzKqgI|Skyfall|Adele
9bFHsd3o1w0|My Heart Will Go On (Titanic)|Celine Dion
#es screen
R551FjiULc0|Bella ciao (Money Heist)|Manu Pilas
TnKyvgoO_VI|Uno más uno son siete (Los Serrano)|Fran Perea
#xx screen
_D0ZQPqeJkk|Star Wars|John Williams
s7L2PVdrb_8|Game of Thrones|Ramin Djawadi
XAYhNHhxN0A|Mission: Impossible|Lalo Schifrin
wtHra9tFISY|Harry Potter|John Williams
wDoDYEFIMas|The Pink Panther|Henry Mancini
_U2laRq-KYM|The Simpsons|Danny Elfman
AA_jatsA8JA|Jurassic Park|John Williams
bC77czRbjd0|Indiana Jones|John Williams
BuYf0taXoNw|Pirates of the Caribbean|Klaus Badelt
ZXLr1HU-QN8|Darth Vader's march|John Williams
cgBvhmxun5M|Back to the Future|Alan Silvestri
ioE_O7Lm0I4|Rocky|Bill Conti
fzw34HKjfjU|The Good, the Bad and the Ugly|Ennio Morricone
fmY7kH-KB48|The Godfather|Nino Rota
3qn7M6aLLHg|Jaws|John Williams
QtxeJ703w18|The Avengers|Alan Silvestri
2rn-vMbFglI|Up|Michael Giacchino
8XDB7GMnbUQ|The Magnificent Seven|Elmer Bernstein
mOc7gL7Le9E|Beverly Hills Cop|Harold Faltermeyer
GJixeXlMlwY|James Bond|John Barry
GzPOWXV05Y8|Chariots of Fire|Vangelis
k8AkSh6faSk|Super Mario Bros.|Koji Kondo
RHLbhkno-1Y|Tetris|Hirokazu Tanaka
`;
