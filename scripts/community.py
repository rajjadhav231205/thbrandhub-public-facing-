from studio import *
from booking import badge

def person(traveller=True,variant=0):
    # A three-quarter bust. Keep the facial plane quiet at small sizes.
    box(K,0,0,.455,1.783,.795,.885,.397)
    box(K,0,0,.173,1.748,.779,.346,.161)
    cyl(C,0,0,.991,.213,.376,.081)
    ball(C,0,-.065,1.45,.431,.409,.55)
    ball(C,.413,-.057,1.381,.095,.083,.123)
    if variant:
        ball(K,0,.09,1.668,.499,.463,.511)
        ball(K,.049,.478,1.767,.285)
        ball(K,-.182,-.321,1.846,.367,.154,.18,(0,-.422,0))
    else:
        ball(K,0,0,1.789,.472,.442,.311)
        ball(K,.349,.014,1.632,.109,.307,.221)
        if traveller:
            ball(M,0,-.343,1.759,.469,.374,.051)
            box(Y,0,-.438,1.902,.134,.044,.089)
    if traveller:
        box(G,0,.359,.696,1.596,.634,1.238,.272)
        for x in [-.489,.489]:
            tube(G,.091,[(x,.398,1.052),(x,-.117,.914),(x,-.402,.523),(x,-.392,.126)])
            box(Y,x,-.487,.381,.207,.082,.103)
    else:
        tube(Y,.039,[(-.35,-.219,.835),(0,-.368,.693),(.35,-.219,.835)])
def icon_traveller_character():
    person();draw('traveller-character',.744,0,.576,.236)
def icon_traveller_duo():
    with group(-.714,.447,0,.935,turn=.391):person()
    with group(.691,-.148,0,.871,turn=-.214):person(True,1)
    draw('traveller-duo',.778,0,.221,.244)
def icon_group_of_friends():
    for i in [-1,1]:
        with group(i,0,.143,.687,turn=-i*.516):person(False,int(i>0))
    with group(0,-.667,0,.891):person()
    draw('group-of-friends',.793,0,.146,.257)
def avatar(x,y,z,s,m=K):
    with group(x,y,z,s):
        ball(m,0,0,.446,.392,.27,.392)
        face(m,0,-.172,1.534,.649,0,.392,.281)
def icon_community_circle():
    ring(K,0,0,0,1.037,.116,F)
    for j in range(5):
        a=j*2*pi/5
        with group(sin(a),-.177,cos(a),.62,tilt=a):
            dot(C,0,0,.799,0,.189)
            avatar(0,-.153,-.017,.74)
    star(0,0,.374)
    draw('community-circle',.718,.104)
def icon_user_profile():
    avatar(0,0,0,1)
    ring(C,0,-.044,.052,.854,.063,F)
    dot(Y,.666,-.524,.151,-.21)
    draw('user-profile',.737)
def icon_profile_badge():
    face(K,0,0,1.919,2.393,0,.234,.16)
    face(C,0,0,1.638,1.823,-.121)
    avatar(0,-.164,.191,.674)
    face(G,0,-.562,.941,.093,-.16)
    box(M,0,0,1.277,.576,.323,.286)
    badge(.699,-.683,-.213,.363)
    draw('profile-badge',.754,-.145)
def icon_friendship_handshake():
    for s in [-1,1]:
        with group(s*1.147,0,.177,tilt=-s*.326):
            box(K,.143*s,0,0,.897,.679,.881,.119)
            box(C,-.382*s,0,0,.182,.647,.779,.056)
            dot(Y,.028*s,-.179,.064,-.344)
    with group(-.128,0,-.103,tilt=.517):
        panel(C,0,0,0,1.197,.528,.766,.163,.126)
        for i in range(4):
            z=.257-i*.181
            panel(C,.467-i*.073,-.161,z,.548,.252,.176,.079,.055)
    panel(G,.408,.038,.11,.819,.578,.626,.161,.121).rotation_euler.y=-.113
    panel(G,.043,-.296,.178,.76,.274,.253,.119,.112).rotation_euler.y=-.587
    for i in range(3):panel(G,-.481+i*.169,-.243,-.365-i*.082,.165,.199,.354,.079,.079).rotation_euler.y=.476
    draw('friendship-handshake',.815,0,.224,.324)
def icon_message_envelope():
    face(K,0,0,2.609,1.789,0,.231,.129)
    poly(G,[(-1.24,.841),(0,-.127),(1.24,.841)],-.138,.061)
    stroke(C,.029,[(-1.248,.834),(0,-.14),(1.248,.834)],-.173)
    dot(Y,0,-.071,.151,-.206)
    draw('message-envelope',.755,.123)
def icon_phone_call():
    path=contour([(-1.146,1.142),(-.682,1.184),(-.46,.639),(-.649,.342),(-.188,-.221),(.377,-.636),(.716,-.423),(1.243,-.663),(1.18,-1.099),(.559,-1.18),(-.546,-.477),(-1.177,.562)])
    poly(K,path,0,.42,.095)
    for i,m in enumerate([C,Y]):arc(m,.05,.047,.024,.608+i*.308,.066,1.539)
    draw('phone-call',.751,.089)
def heart(m=K):
    side=[(0,.688),(.402,.93),(.934,.796),(1.124,.385),(.904,-.166),(0,-1.004)]
    poly(m,contour(side+[(-x,z) for x,z in side[-2:0:-1]]),0,.394,.114)
def icon_heart():
    heart()
    stroke(C,.033,[(-.912,.062),(-.402,.062),(-.153,.481),(.161,-.403),(.368,.062),(.71,.062)],-.22)
    dot(Y,.698,.066,.107,-.237)
    draw('heart',.743,.137)
def icon_star_rating():
    face(K,0,0,3.297,1.139,0,.287,.208)
    for i in range(5):star((i-2)*.609,0,.286,C if i else Y,-.153)
    draw('star-rating',.803,.147)
def icon_review_document():
    face(K,0,0,1.916,2.373,0,.167,.113)
    for i in [-1,0,1]:star(i*.528,.661,.226,Y,-.103)
    for i in range(4):face(C,-.199 if i==3 else 0,.145-i*.254,1 if i==3 else 1.398,.062,-.105)
    draw('review-document',.727)
def icon_volunteer_hands():
    with group(0,0,.545,.587):heart()
    for i in [-1,1]:
        with group(i*.349,0,-.568,tilt=.629*i):
            box(K,0,0,-.49,.522,.422,.412)
            box(Y,0,0,-.289,.53,.41,.066)
            panel(C,0,0,.01,.505,.353,.584,.18,.088)
            for j in range(3):panel(C,i*(.192-j*.132),.086-j*.086,.423,.161,.151,.523-.078*j,.071,.066)
            panel(C,-.233*i,-.124,.142,.151,.162,.394,.072,.07).rotation_euler.y=-i*.517
    draw('volunteer-hands',.737)
def icon_social_connection_network():
    for j in range(5):
        a=j*2*pi/5
        x,z=1.184*sin(a),1.184*cos(a)
        stroke(M,.056,[(0,0),(x,z)],0)
        dot(K,x,z,.291,-.048,.217)
        dot(Y if j==0 else C,x,z,.117,-.181)
    dot(K,0,0,.582,-.115,.237)
    avatar(0,-.267,-.074,.524,C)
    draw('social-connection-network',.731)
