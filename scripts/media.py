from studio import *
from experiences import photo
from work import book, headphones
from community import avatar

def icon_video_camera():
    box(K,0,0,0,2.13,1.429,1.429,.247)
    for x,r,m in [(1.078,.553,G),(1.211,.507,Y),(1.331,.527,K),(1.45,.442,L)]:
        cyl(m,x,0,0,r,.193,.036,R)
    face(G,0,0,1.773,1.041,-.721,.072,.111)
    dot(Y,-.61,.212,.106,-.768)
    face(C,-.293,.212,.341,.06,-.78)
    handle(-.11,0,.686,.634,.441)
    draw('video-camera',.763,-.049,.719)

def icon_film_camera():
    face(K,0,0,2.206,1.367,0,.799,.183)
    for x in [-.572,.572]:
        dot(G,x,1.191,.565,0,.484)
        dot(C,x,1.191,.464,-.247)
        for i in range(5):
            a=2*pi*i/5
            dot(K,x+.28*cos(a),1.191+.28*sin(a),.124,-.285)
        dot(Y,x,1.191,.071,-.297)
    cyl(M,1.35,0,0,.273,.619,.035,R,.594)
    cyl(Y,1.659,0,0,.596,.087,.017,R)
    cyl(L,1.71,0,0,.521,.059,.02,R)
    face(C,-.411,0,.872,.1,-.404)
    draw('film-camera',.743,0,.414)
def icon_photo_album():
    book(2.143,2.284)
    with group(.132,-.342,.168,.601,tilt=.09):photo()
    face(C,.129,-.632,.907,.056,-.339)
    draw('photo-album',.726,-.103,.556)
def icon_image_gallery():
    for i,m in [(2,K),(1,C)]:
        face(m,.138*i,.126*i,2.374,1.935,.234*i,.195,.119)
    photo()
    draw('image-gallery',.75,.113)
def icon_microphone():
    cyl(K,0,0,0,.186,2.19,.036,top=.316)
    cyl(C,0,0,-1.086,.18,.122)
    cyl(Y,0,0,.874,.321,.145)
    ball(G,0,0,1.552,.596)
    ring(M,0,0,1.579,.588,.042)
    for i in [-2,-1,1,2]:
        ring(K,0,0,1.554+.138*i,(.596**2-(.138*i)**2)**.5,.021)
    face(M,0,.183,.193,.422,-.263)
    dot(Y,0,.265,.063,-.31)
    draw('microphone',.833,-.587)
def icon_music_notes():
    for x,z,m in [(-.741,-.865,K),(.741,-.516,K)]:
        ball(m,x,0,z,.526,.219,.365,(0,-.33,0))
        face(m,x+.397,z+.919,.233,1.943,0,.243)
    with group(.386,0,1.006,tilt=-.231):
        face(K,0,0,1.747,.543,0,.258)
        face(C,0,-.12,1.545,.067,-.136)
        face(Y,0,.069,1.545,.116,-.136)
    draw('music-notes',.753,-.084)
def icon_headphone_player():
    headphones()
    with group(0,-.331,.548):
        face(K,0,0,1.047,1.543,0,.312,.133)
        face(C,0,.336,.861,.633,-.164)
        dot(G,0,-.357,.313,-.171)
        dot(Y,0,-.357,.146,-.217)
        poly(K,[(-.09,.52),(.174,.342),(-.09,.169)],-.21,.038)
    draw('headphone-player',.732,0,.294)

def icon_newspaper():
    face(K,0,0,2.704,2.129,0,.424,.118)
    face(C,-.058,0,2.424,2.104,-.219,.086)
    face(K,-.066,.779,2.124,.272,-.282)
    face(G,-.618,.085,.981,.794,-.285)
    dot(Y,-.618,.085,.263,-.328)
    for i in range(9):
        z=.434-i*.16
        face(K,.481 if i<5 else -.073,z,.98 if i<5 else 2.082,.064,-.277)
    draw('newspaper',.724,-.064)

def icon_open_book():
    for s in (-1,1):
        with group(tilt=-s*.187):
            face(K,.778*s,0,1.588,2.132,0,.199,.082)
            face(C,.764*s,0,1.457,2.018,-.139,.166)
            for j in range(6):
                face(G if j else Y,.751*s,.711-j*.235,1.091 if j and j<5 else .847,.059,-.228)
    draw('open-book',.78,.037,.347,.748)
def icon_social_media_phone():
    face(K,0,0,1.546,2.781,0,.225,.227)
    face(C,0,0,1.418,2.648,-.111,.059,.17)
    face(K,0,1.225,.491,.111,-.144)
    avatar(-.421,-.178,.821,.241)
    face(G,.165,.846,.559,.072,-.147)
    with group(0,-.148,-.075,.51):photo()
    for i,m in enumerate([Y,K,G]):dot(m,-.418+i*.18,-.921,.06,-.161)
    face(K,0,-1.201,.479,.044,-.139)
    draw('social-media-phone',.748,-.157,.394)
