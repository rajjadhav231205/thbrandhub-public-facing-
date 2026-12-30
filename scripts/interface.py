from studio import *

def icon_filter_funnel():
    cyl(K,0,0,.375,.317,1.145,.046,top=1.269)
    ring(M,0,0,.957,1.224,.075)
    cyl(C,0,0,.936,1.146,.047)
    cyl(D,0,0,.958,1.048,.048)
    cyl(K,0,0,-.624,.312,.928,.038)
    cyl(Y,0,0,-.302,.321,.141,.018)
    draw('filter-funnel',.744,-.143,.39,.594)

def icon_notification_bell():
    ball(Y,0,0,-.853,.29)
    ring(M,0,0,1.092,.239,.073,F)
    ball(K,0,0,.263,.811,.811,.895)
    cyl(K,0,0,-.181,.878,.946,.061,top=.806)
    cyl(C,0,0,-.558,.896,.14,.018)
    cyl(K,0,0,-.745,1.115,.271,.071,top=.852)
    draw('notification-bell',.735,-.169)

def icon_settings_gear():
    # Each tooth shares the same radial pitch and base.
    pts=[]
    for i in range(9):
        for j,r in [(-.42,1),(-.29,1),(-.213,1.295),(.213,1.295),(.29,1)]:
            a=2*pi*(i+j)/9
            pts.append((r*cos(a),r*sin(a)))
    poly(K,pts,0,.48,.049)
    ring(C,0,-.235,0,.602,.058,F)
    dot(G,0,0,.472,-.247,.144)
    dot(Y,0,0,.213,-.336,.058)
    draw('settings-gear',.729,.07)
def arrow(z,y,up,m):
    with group(y=y,z=z,tilt=0 if up else pi):
        poly(m,[(-.182,-.699),(.182,-.699),(.182,.106),(.577,.106),(0,.744),(-.577,.106),(-.182,.106)],0,.164,.041)
def icon_download_tray():
    box(K,0,0,-.854,2.473,.982,.227)
    for x in [-1.115,1.115]:box(K,x,0,-.622,.241,.982,.667)
    face(C,0,-.858,.838,.065,-.493)
    arrow(.324,0,False,K)
    face(Y,0,.796,.368,.116,-.084)
    draw('download-tray',.746)
def cloud():
    pts=[(-1.04,-.61),(-1.406,-.424),(-1.518,-.059),(-1.36,.362),(-.995,.531),(-.781,.521),(-.586,.964),(-.137,1.179),(.365,1.082),(.673,.762),(.76,.468),(1.206,.388),(1.501,.067),(1.47,-.333),(1.122,-.607),(0,-.633)]
    poly(K,contour(pts),0,.621,.057)
def icon_upload_cloud():
    cloud()
    arrow(-.025,-.341,True,C)
    face(Y,0,-.454,.369,.147,-.424)
    draw('upload-cloud',.771)
def icon_cloud_storage():
    cloud()
    for i in range(2):
        z=-.889+.546*i
        face(G,0,z,2.034,.522,-.485,.608,.108)
        face(C,-.28,z,1.037,.087,-.796)
        dot(Y,.659,z,.087,-.811)
    draw('cloud-storage',.762)

def icon_shield_check():
    pts=[(-1.066,.876),(0,1.302),(1.066,.876),(.944,-.438),(.609,-.887),(0,-1.298),(-.609,-.887),(-.944,-.438)]
    poly(K,pts,0,.431,.059)
    for s,y,m in [(.883,-.216,C),(.825,-.254,G)]:
        poly(m,[(s*x,s*z) for x,z in pts],y,.061,.017)
    tick(0,.067,-.311,2.652,Y)
    draw('shield-check',.736)

def icon_warning_sign():
    pts=[(-1.389,-.886),(1.389,-.886),(0,1.486)]
    poly(K,pts,0,.367,.09)
    for s,y,m in [(.841,-.18,C),(.747,-.226,K)]:
        poly(m,[(s*x,s*z) for x,z in pts],y,.078,.03)
    face(Y,0,.251,.176,.758,-.286,.106,.087)
    dot(Y,0,-.368,.097,-.286)
    draw('warning-sign',.779,0,.311,.21)
def roundel():
    dot(K,0,0,1.211,0,.406)
    ring(M,0,-.174,0,1.089,.059,F)
def icon_information_symbol():
    roundel()
    dot(Y,0,.604,.167,-.236,.127)
    face(C,0,-.213,.269,.947,-.239,.126)
    face(C,-.117,.194,.455,.158,-.237,.126)
    face(C,0,-.614,.691,.164,-.236,.126)
    draw('information-symbol',.702)
def icon_help_lifebuoy():
    ring(K,0,0,0,.925,.31,F)
    ring(M,0,0,0,1.327,.044,F)
    for i in range(4):
        with group(tilt=pi*i/2+.553):
            for j in range(-3,4):
                with group(tilt=j*.056):
                    ring(Y if abs(j)==3 else C,0,0,.924,.282,.058,R)
            box(M,0,0,1.26,.097,.144,.193)
    draw('help-lifebuoy',.761)
def icon_checkmark_badge():
    roundel()
    ring(C,0,-.22,0,.963,.048,F)
    tick(0,0,-.253,2.977,Y)
    draw('checkmark-badge',.711)
def icon_battery():
    face(K,0,0,2.718,1.434,0,.737,.169)
    box(M,1.425,0,0,.215,.463,.663)
    for i,m in enumerate([C,C,C,Y]):face(m,(i-1.5)*.592,0,.489,1.019,-.384,.098,.058)
    draw('battery',.773,.178,.457)
def icon_flashlight():
    cyl(K,0,0,-.632,.331,2.016)
    for i in range(6):ring(M,0,0,-1.521+i*.113,.325,.022)
    cyl(Y,0,0,.364,.343,.213)
    cyl(K,0,0,.786,.334,.737,top=.65)
    cyl(M,0,0,1.252,.651,.324)
    cyl(I,0,0,1.419,.527,.056)
    ring(K,0,0,1.426,.597,.057)
    dot(C,0,-.074,.123,-.332)
    draw('flashlight',.83,-.478,.37,.633)
def icon_binocular_viewfinder():
    for x in [-.581,.581]:
        dot(K,x,0,.675,0,.434)
        ring(C,x,-.218,0,.523,.038,F)
        ball(L,x,-.23,0,.46,.126,.46)
    for s in (-1,1):
        for t in (-1,1):
            stroke(M,.073,[(s*1.02,t*.942),(s*1.463,t*.942),(s*1.463,t*.531)],0)
    dot(Y,0,0,.152,-.256,.174)
    draw('binocular-viewfinder',.785,0,.194,.238)
def icon_sparkle():
    for x,z,r,m in [(-.327,-.083,1.219,K),(.736,.974,.473,Y),(.888,-.613,.377,C)]:
        pts=[]
        for i in range(4):
            for j in range(14):
                t=j/14
                u,v=t**2*r,(1-t)**2*r
                for _ in range(i):u,v=v,-u
                pts.append((x+u,z+v))
        poly(m,pts,0,.253*r,.018*r)
    draw('sparkle',.748,-.053)
