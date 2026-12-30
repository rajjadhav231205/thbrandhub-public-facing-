from studio import *
from community import avatar

def screen(call=False):
    box(M,0,0,.08,1.06,.76,.126)
    box(K,0,.128,.447,.31,.205,.796)
    face(K,0,1.482,2.75,1.78,0,.162,.137)
    face(L,0,1.535,2.61,1.522,-.079,.027,.08)
    face(Y,.998,.696,.204,.067,-.095)
    if call:
        for x,m in [(-.619,C),(.619,G)]:
            face(m,x,1.651,1.144,1.019,-.134)
            avatar(x,-.164,1.585,.472,K if x<0 else C)
        for x,m in [(-.3,C),(0,Y),(.3,C)]: dot(m,x,.96,.089,-.154)
    else: face(C,0,.696,.375,.042,-.085)

def keys():
    box(K,0,0,0,2.68,.942,.128)
    for j in range(4):
        for i in range(12):
            if j==0 and 2<i<9:continue
            box(Y if i==11 and j==3 else (G if j==0 or i in (0,11) else C),
                (i-5.5)*.214,-.316+j*.21,.09,.188,.173,.085,.026)
    box(C,0,-.316,.091,1.242,.174,.086,.03)

def icon_desktop_computer():
    screen()
    with group(1.936,.035,0):
        box(K,0,0,1,.792,1.22,2,.094)
        dot(C,0,1.697,.098,-.611)
        face(Y,0,1.385,.37,.065,-.611)
        for i in range(5):face(G,0,.255+.123*i,.455,.039,-.611)
    draw('desktop-computer',.764)

def icon_monitor():
    screen()
    draw('monitor',.75,.015)
def icon_video_call_screen():
    screen(True)
    draw('video-call-screen',.751,0,.298)
def icon_keyboard():
    keys()
    draw('keyboard',.821,-.079,.472,.843)

def icon_mouse():
    ball(K,0,0,0,.83,1.385,.536)
    ball(M,0,-.043,-.232,.74,1.235,.339)
    tube(C,.028,[(0,1.385*sin(t),.534*cos(t)) for t in [.22,.51,.81,1.11,1.43,1.73]])
    cyl(G,0,.529,.507,.218,.216,.046,R)
    cyl(Y,0,.529,.529,.221,.132,.029,R)
    draw('mouse',.721,.032,.537,.892)

def icon_office_desk():
    for x in (-1.361,1.361):
        for y in (-.572,.572):box(K,x,y,.809,.114,.114,1.617)
        box(M,x,0,.083,.123,1.254,.118)
    box(K,0,0,1.658,3.039,1.484,.139)
    box(C,.912,.01,1.296,1.052,1.184,.622)
    for z in [1.155,1.443]:
        face(K,.913,z,.957,.254,-.59)
        face(Y,.913,z,.287,.052,-.637)
    with group(-.567,.222,1.725,.48):screen()
    with group(-.567,-.336,1.789,.438):keys()
    draw('office-desk',.792)
def icon_ergonomic_chair():
    for i in range(5):
        a=2*pi*i/5
        with group(turn=a):
            cyl(K,0,-.825,.104,.104,.156,.034,R)
            line(M,.06,(0,0,.334),(0,-.825,.205))
    cyl(M,0,0,.609,.121,.587)
    cyl(Y,0,0,.658,.125,.09)
    box(K,0,0,1.006,1.504,1.306,.246,.12)
    box(G,0,0,1.131,1.485,1.314,.147)
    with group(y=.54,z=1.009,pitch=-.163):
        face(K,0,.792,1.392,1.449,0,.187,.31)
        face(C,0,.797,1.207,1.296,-.086,.074,.263)
        face(G,0,.404,1.237,.237,-.159,.171,.097)
        box(M,0,0,1.58,.257,.12,.348)
        face(K,0,1.78,.926,.398,0,.244,.123)
    for x in [-.789,.789]:
        box(M,x,0,1.248,.099,.146,.569)
        box(K,x,-.045,1.556,.164,.739,.117)
    draw('ergonomic-chair',.798,-.025)

def book(w=1.795,h=2.44):
    face(K,0,0,w,h,0,.343,.104)
    face(C,.007,0,w-.036,h-.061,-.129,.196,.072)
    face(K,0,0,w,h,-.259,.097,.094)
    face(M,-w*.435,0,w*.111,h,-.308,.066)
def icon_notebook():
    book()
    face(Y,.546,0,.129,2.454,-.327)
    face(C,-.084,.432,.887,.38,-.328)
    for z in [.389,.462]:face(G,-.135,z,.581,.029,-.36)
    draw('notebook',.727,-.11,.526)
def icon_pen():
    cyl(K,0,0,0,.176,2.755,.046)
    cyl(C,0,0,-1.546,.03,.407,.012,top=.175)
    cyl(M,0,0,-1.79,.032,.146)
    cyl(Y,0,0,.438,.184,.089)
    cyl(M,0,0,.943,.188,.882)
    cyl(C,0,0,1.488,.123,.249)
    box(M,.118,-.155,1.249,.151,.249,.105)
    box(C,.118,-.243,.896,.094,.059,.796)
    draw('pen',.869,-.698)

def icon_desk_calendar():
    box(K,0,0,.061,2.585,1.154,.122)
    with group(y=.256,z=.993,pitch=.343):
        face(K,0,0,2.546,1.918,0,.159,.112)
    with group(y=-.268,z=.994,pitch=-.324):
        face(K,0,0,2.526,1.895,0,.188,.089)
        face(C,0,-.123,2.301,1.343,-.116)
        for i in range(7):
            ring(M,(i-3)*.312,0,1,.129,.034,R)
            for j in range(4):face(K if (i,j)!=(4,2) else Y,(i-3)*.302,.307-j*.291,.179,.161,-.172)
    draw('desk-calendar',.741)

def icon_wi_fi_signal():
    for i,m in enumerate([C,K,K]):
        arc(m,.124,0,0,.541+i*.429,.746,2.396)
    dot(Y,0,0,.199,0,.197)
    draw('wi-fi-signal',.761,.04,.28)
def icon_power_bank():
    face(K,0,0,1.614,2.67,0,.646,.217)
    box(M,0,0,1.34,1.54,.608,.081)
    for x in [-.354,.354]:
        box(C,x,0,1.386,.416,.203,.031)
        box(D,x,0,1.411,.306,.108,.038)
    for i in range(4):dot(C if i else Y,-.463+.159*i,1,.038,-.323)
    poly(Y,[(.069,.516),(-.328,-.048),(-.047,-.048),(-.099,-.511),(.332,.055),(.048,.055)],-.329,.064)
    draw('power-bank',.726,-.221,.536,.607)
def headphones():
    arc(K,.136,0,1.298,1.096)
    arc(C,.061,0,1.298,.944,.3,pi-.3)
    for s in (-1,1):
        box(M,s*1.092,0,1.142,.129,.237,.552)
        box(Y,s*1.092,0,1.149,.154,.244,.104)
        with group(s*.984,0,.642,tilt=s*.206):
            cyl(K,0,0,0,.53,.366,.098,R)
            cyl(M,s*.179,0,0,.395,.092,.039,R)
            cyl(Y,s*.216,0,0,.209,.039,.016,R)
            ring(C,-s*.218,0,0,.393,.146,R)
def icon_headphones():
    headphones()
    draw('headphones',.749,-.131,.55)
def icon_meeting_table():
    for y in [-.819,.819]:
        for x in [-1,0,1]:
            box(K,x,y,.585,.814,.737,.123)
            face(K,x,1.061,.814,.937,y*1.392,.138,.141)
            face(C,x,1.119,.688,.705,y*1.321,.076,.122)
            cyl(M,x,y,.302,.063,.51)
            cyl(M,x,y,.072,.31,.072)
    box(K,0,0,.979,3.546,1.448,.143)
    for x in [-1,0,1]:
        box(C,x,0,1.076,.512,.7,.055)
        box(Y,x+.31,0,1.076,.068,.6,.066)
    draw('meeting-table',.804,0,.54,.706)
def icon_bookshelf():
    for x in [-1.066,1.066]:box(K,x,0,1.286,.126,.788,2.572)
    for z in [.099,.901,1.701,2.504]:box(K,0,0,z,2.195,.777,.131)
    for j in range(3):
        for i,m in enumerate([K,C,G,Y if j==1 else C,K,G,C,K]):
            if i==5 and j!=1: continue
            h=.433+((i*3+j)%5)*.05
            box(m,(i-3.5)*.239,0,.152+j*.8+h/2,.21,.594,h,.022)
    draw('bookshelf',.704)
def icon_house_plant():
    cyl(K,0,0,.513,.537,.988,.048,top=.761)
    cyl(Y,0,0,.865,.743,.089)
    cyl(D,0,0,1.016,.698,.059)
    for i in range(8):
        with group(z=1,turn=i*2.4,tilt=.341+i*.131):
            cyl(M,0,0,.46,.032,.946)
            ball(C if i in (2,5) else G,0,0,1.079,.346,.086,.679)
    draw('house-plant',.77)
def icon_laundry_basket():
    cyl(K,0,0,.869,.942,1.688,.089,top=1.18)
    ring(M,0,0,1.713,1.171,.084)
    for j in range(3):
        for i in range(18):
            with group(z=.415+.461*j,turn=2*pi*i/18):
                face(D,0,0,.22,.339,-.983-j*.066,.057,.102)
    for i,m in enumerate([G,C,Y,C]):
        cyl(m,(i-1.5)*.435,0,1.762,.273,1.624,.061,F)
    draw('laundry-basket',.737)
