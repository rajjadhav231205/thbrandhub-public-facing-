from studio import *

def building(hotel):
    h=3.14 if hotel else 2.39
    box(K,0,0,h/2,2.17,1.26,h,.112)
    box(G,0,0,h,2.32,1.38,.118)
    for j in range(4 if hotel else 3):
        for x in [-.72,-.238,.238,.72]:
            face(C if (j+x>1.5 or x<0) else M,x,h-.36-j*.49,.245,.319,-.643,r=.02)
        for y in [-.31,.31]:
            box(M,1.092,y,h-.36-j*.49,.039,.314,.323)
    box(D,0,-.64,.339,.692,.056,.678)
    for x in [-.143,.143]:face(C,x,.319,.247,.577,-.681)
    box(Y,0,-.829,.697,1.17,.569,.097)
    box(G,0,-.121,.044,2.335,1.737,.092)
    if hotel:
        face(K,0,h+.235,1.359,.433,0,.153)
        for x in [-.4,0,.4]:star(x,h+.238,.171,y=-.099)
    else:
        for i in [-1,1]:box(K,i*.57,0,h+.292,1.397,1.438,.126,.056,(0,i*.469,0))
        poly(G,[(-1.08,h),(0,h+.57),(1.08,h)],0,1.245)
        dot(Y,0,h+.233,.124,-.627)
def icon_hostel_building():
    building(False);draw('hostel-building',.71)
def icon_hotel_building():
    building(True);draw('hotel-building',.711)

def bed(single):
    w=1.32 if single else 2.435
    box(K,0,0,.443,w,2.352,.302)
    box(C,0,0,.664,w-.019,2.308,.187)
    box(K,0,-.339,.753,w+.016,1.697,.153)
    box(Y,0,.414,.841,w,.143,.05)
    box(K,0,1.131,.793,w+.07,.152,1.232,.073)
    for i in [0] if single else [-.551,.551]:
        box(C,i,.774,.922,.926,.54,.206,.102,(-.25,0,0))
    for x in [-1,1]:
        for y in [-1,1]:box(M,x*(w/2-.121),y,.166,.116,.139,.309)
    if single:
        for y in [-1.079,1.079]:box(K,-.617,y,1.286,.086,.086,1.378)
        box(K,-.629,0,1.937,.087,2.26,.081)
        box(K,0,1.088,1.92,w,.102,.097)
        for j in range(6):box(G,-.619,.938-j*.106,1.348,.099,.122,1.086)
        box(Y,-.619,.674,1.325,.12,.671,.071)
def icon_dormitory_bed():
    bed(True);draw('dormitory-bed',.764,0,.76,.416)
def icon_private_bed():
    bed(False);draw('private-bed',.77,0,.653,.52)
def icon_keycard():
    panel(K,0,0,0,2.52,.099,1.612,.153)
    face(C,0,.442,2.51,.203,-.05,.021,.01)
    dot(Y,-.774,-.199,.177,-.065)
    face(Y,-.774,-.382,.123,.234,-.062)
    for i in range(3):arc(C,.022,.491,-.269,.156+i*.101,-.81,.81,-.071)
    draw('keycard',.788,.185)
def icon_room_door():
    face(K,0,1.42,1.821,2.846,0,.301,.043)
    face(C,0,1.359,1.611,2.716,-.152)
    with group(-.768,-.195,0,turn=-.467):
        face(K,.78,1.33,1.56,2.666,0,.123)
        dot(C,.79,1.802,.052,-.067)
        face(M,1.311,1.221,.221,.527,-.075)
        box(Y,1.209,-.169,1.289,.383,.138,.073)
    draw('room-door',.735,0,.518,.247)
def icon_front_desk():
    box(K,0,0,.658,2.75,1.032,1.316)
    box(C,0,0,1.31,2.916,1.131,.093)
    for i in range(-8,9):box(G,i*.141,-.518,.676,.054,.05,1.004)
    box(K,-.594,0,1.86,1.12,.103,.748)
    box(M,-.594,0,1.476,.117,.11,.344)
    cyl(K,.748,-.206,1.412,.321,.091)
    ball(Y,.748,-.206,1.468,.257,.257,.195)
    cyl(K,.748,-.206,1.699,.077,.107)
    draw('front-desk')
def icon_luggage_rack():
    for x in [-1,1]:
        for i in [-1,1]:
            line(K,.064,(x+.056*i,i*.704,0),(x+.056*i,-i*.702,1.455))
            cyl(Y,x*1.125,0,.725,.11,.07,.018,R)
        line(M,.049,(x,.701,1.427),(x,.701,1.955))
    for y in [-.702,.702]:cyl(K,0,y,1.449,.072,2.29,.02,R)
    line(K,.047,(-1,.701,1.955),(1,.701,1.955))
    for i in range(-2,3):box(C if abs(i)==1 else K,i*.416,0,1.511,.229,1.457,.052)
    draw('luggage-rack',.768,0,.457,.515)

def cabinet(locker):
    box(K,0,0,1.35,2.121,.937,2.7)
    for x in [-.506,.506]:
        for z in ([.711,1.986] if locker else [1.36]):
            face(G,x,z,.978,1.234 if locker else 2.516,-.47,.084)
            if locker:
                for i in range(3):face(D,x,z+.261+i*.081,.517,.042,-.519,.022)
                face(C,x,z-.046,.32,.155,-.524)
                dot(Y,x+.282,z-.372,.082,-.527)
            else:
                box(Y,x*.232,-.594,1.386,.054,.131,.604)
                face(C,x,.396,.922,.028,-.519)
def icon_locker():
    cabinet(True);draw('locker',.706)
def icon_wardrobe():
    cabinet(False);draw('wardrobe',.699)

def icon_shower():
    tube(K,.066,[(-.943,0,-1.21),(-.943,0,1.115),(-.842,0,1.376),(.375,0,1.386),(.483,0,1.134)])
    cyl(Y,.473,0,1.101,.132,.197)
    cyl(K,.473,0,.933,.757,.217,.038,top=.19)
    cyl(C,.473,0,.818,.708,.043)
    for i in range(-2,3):
        for j in range(3):
            x=.47+i*(.231+j*.043)
            z=.557-.484*j-.069*(i%2)
            cyl(C if i%2 else G,x,0,z,.032,.254,.029,(0,-i*.044,0))
    cyl(Y,-.95,0,-.703,.124,.233)
    draw('shower',.77,0,.416,-.12)

def bowl(width,depth,base,top,power):
    # Continuous outer shell, rolled lip and recessed ceramic interior.
    profile=[(.6,0),(.71,.035),(.784,.113),(.952,.77),(.971,.86),
             (1,.914),(1,.966),(.977,1),(.905,1),(.865,.966),
             (.843,.898),(.718,.415),(.612,.314),(.51,.288)]
    points=[]
    faces=[]
    def rounded(x):return (1 if x>=0 else -1)*abs(x)**power
    for radius,f in profile:
        for j in range(128):
            a=pi*j/64
            points.append((radius*width*rounded(cos(a)),radius*depth*rounded(sin(a)),base+(top-base)*f))
    for i in range(len(profile)-1):
        for j in range(128):
            a=i*128+j
            b1=i*128+(j+1)%128
            faces.append((a,b1,b1+128,a+128))
    faces.append(tuple(range(len(points)-128,len(points))))
    data=b.data.meshes.new('Bowl')
    data.from_pydata(points,[],faces)
    o=b.data.objects.new('Bowl',data)
    scene.collection.objects.link(o)
    data.materials.append(K)
    data.materials.append(C)
    for i,f in enumerate(data.polygons):
        f.material_index=int(i>=4*128)
        f.use_smooth=True

def basin(tub):
    if tub:
        bowl(1.49,.751,.156,1.153,.51)
        for x in [-.784,.784]:
            for y in [-.328,.328]:cyl(M,x,y,.116,.084,.231)
        x,y=1.374,.131
    else:
        cyl(K,0,0,.52,.304,1.04,.083,top=.243)
        bowl(1.121,1.121,.894,1.455,1)
        cyl(M,0,0,1.065,.129,.039)
        x,y=.18,1.018
    h=1.153 if tub else 1.455
    tube(M,.055,[(x,y,h),(x,y,h+.578),(x-.381,y-.25,h+.57),(x-.381,y-.25,h+.419)])
    cyl(Y,x,y,h+.097,.112,.192)
def icon_bathtub():
    basin(True);draw('bathtub',.78,0,.435,.499)
def icon_wash_basin():
    basin(False);draw('wash-basin',.737,0,.413,.519)
def icon_toilet():
    box(K,0,.642,1.14,1.172,.45,1.742,.184)
    box(C,0,.642,2.005,1.195,.47,.087)
    cyl(Y,0,.634,2.072,.127,.05)
    cyl(K,0,0,.321,.496,.636,.053,top=.351)
    ball(K,0,-.217,.785,.682,.872,.525)
    ball(C,0,-.243,1.068,.702,.889,.157)
    ball(K,0,-.283,1.164,.495,.665,.066)
    draw('toilet',.732,0,.846,.515)
def icon_towel():
    for i,m in enumerate([K,C,K]):
        box(m,0,0,i*.337,2.254,1.392,.348,.171)
    for x,m in [(.554,Y),(.686,C)]:
        box(m,x,0,.682,.077,1.405,.35,.037)
    cyl(K,0,.112,1.217,.393,1.957,.087,R)
    for r,m in [(.303,C),(.204,G),(.116,C)]:ring(m,.984,.112,1.217,r,.026,R)
    draw('towel',.769)
def icon_soap_dispenser():
    cyl(K,0,0,1, .767,2,.246)
    cyl(C,0,0,1.133,.771,.393,.013)
    cyl(M,0,0,2.045,.31,.186)
    cyl(Y,0,0,2.231,.118,.288)
    box(K,-.261,0,2.431,1.168,.386,.137)
    box(K,-.791,0,2.348,.112,.331,.173)
    draw('soap-dispenser',.754,-.079)
def icon_hair_dryer():
    box(K,.264,0,-.766,.349,.408,1.522,.128,(0,-.222,0))
    box(Y,.061,-.206,-.78,.112,.053,.214)
    cyl(K,0,0,0,.427,1.897,.177,R,.597)
    cyl(C,.912,0,0,.598,.155,.026,R)
    cyl(M,1.021,0,0,.552,.11,.038,R)
    for j in range(1,5):ring(K,1.083,0,0,.104*j,.021,R)
    box(M,-1.089,0,0,.483,.665,.313)
    draw('hair-dryer',.765,.14,.602)
def icon_clothes_hanger():
    tube(K,.065,[(-1.452,0,-.573),(-1.5,0,-.355),(-.295,0,.312),(0,0,.393),(.295,0,.312),(1.5,0,-.355),(1.452,0,-.573)])
    line(K,.051,(-1.452,0,-.573),(1.452,0,-.573))
    tube(M,.044,[(0,0,.367),(0,0,.711),(.287,0,1.11),(0,0,1.347),(-.269,0,1.12)])
    cyl(Y,0,0,.499,.098,.212)
    for x in [-1,1]:cyl(C,x*.847,0,-.57,.059,.429,.014,R)
    draw('clothes-hanger',.806,.059)

def icon_air_conditioner():
    box(K,0,0,0,3.327,.872,1.167,.156)
    face(G,0,.086,3.251,.814,-.436,.093)
    face(C,0,-.413,2.909,.117,-.474)
    dot(Y,1.284,.049,.067,-.498)
    for x in [-.796,0,.796]:tube(M,.027,[(x,-.387,-.584),(x,-.596,-.966),(x+.244,-.675,-1.187)])
    draw('air-conditioner',.779)
def icon_ceiling_fan():
    for i in range(3):
        with group(turn=i*2*pi/3):
            box(K,1.008,0,0,1.735,.397,.082,.04,(.198,0,0))
            box(C,1.578,0,0,.116,.407,.087,.02,(.198,0,0))
    cyl(M,0,0,.492,.068,1)
    cyl(K,0,0,.967,.34,.206,.035,top=.17)
    cyl(K,0,0,0,.436,.329,.061)
    cyl(Y,0,0,-.171,.33,.072)
    draw('ceiling-fan',.812,.033,.251,-.667)
def icon_wi_fi_router():
    box(K,0,0,0,2.506,1.432,.379)
    for x in [-1,1]:
        line(K,.062,(x,.559,.114),(1.247*x,.559,1.853))
        cyl(Y,x,.559,.23,.108,.206)
    for j in range(5):dot(Y if j==0 else C,.024+j*.178,0,.044,-.72)
    with group(0,-.253,.205,pitch=-pi/2):wifi(0,0,0,.79)
    draw('wi-fi-router',.764,0,.351,.558)
def icon_power_outlet():
    panel(K,0,0,0,2.152,.432,2.154,.228)
    dot(C,0,0,.756,-.21)
    for x,z in [(0,.359),(-.351,-.22),(.351,-.22)]:dot(D,x,z,.129,-.247)
    dot(Y,.79,.799,.066,-.225)
    draw('power-outlet',.709,-.08)
def icon_water_dispenser():
    box(K,0,0,.983,1.543,1.124,1.966,.131)
    face(G,0,1.183,1.21,.925,-.566)
    box(M,0,-.653,.717,1.22,.321,.091)
    for x,m in [(-.292,Y),(.292,C)]:cyl(m,x,-.65,1.456,.093,.252)
    cyl(C,0,0,2.11,.276,.348)
    cyl(G,0,0,2.673,.612,.986,.201)
    for z in [2.47,2.882]:ring(C,0,0,z,.603,.031)
    draw('water-dispenser',.764)
def icon_elevator():
    face(K,0,1.411,2.43,2.828,0,.413)
    for i in [-1,1]:
        face(M,i*.465,1.138,.894,2.278,-.209,r=.018)
        stroke(C if i<0 else Y,.038,[(i*.37-.145,2.489-i*.07),(i*.37,2.489+i*.08),(i*.37+.145,2.489-i*.07)])
    dot(Y,1.072,1.322,.054)
    draw('elevator',.687)
def icon_cctv_camera():
    box(K,-.716,0,-.818,.137,.685,.763)
    line(M,.079,(-.688,0,-.854),(.017,0,-.854),(.017,0,-.264))
    with group(tilt=.272):
        cyl(K,0,0,0,.5,1.816,.094,R)
        cyl(C,.751,0,0,.508,.119,.026,R)
        cyl(M,.935,0,0,.348,.133,.019,R)
        ball(L,1.007,0,0,.093,.249,.249)
        box(K,0,0,.45,2.157,1.072,.087)
        dot(Y,.559,0,.062,-.513)
    draw('cctv-camera',.78,0,.749)
def icon_first_aid_kit():
    handle(0,0,.79,.457,.351,t=.073)
    panel(K,0,0,0,2.416,.795,1.67,.194,.106)
    for x in [-.75,.75]:box(Y,x,-.302,.815,.229,.263,.169)
    face(C,0,0,.907,.272,-.419)
    face(C,0,0,.272,.907,-.421)
    draw('first-aid-kit',.74)
def icon_fire_extinguisher():
    cyl(K,0,0,1.166,.566,2.33,.286)
    cyl(C,0,0,1.083,.569,.55,.02)
    cyl(Y,0,0,2.407,.132,.279)
    box(K,.241,0,2.589,.924,.231,.082,.036,(0,.156,0))
    box(M,.261,0,2.751,.861,.217,.077)
    tube(M,.047,[(-.092,0,2.407),(-.78,0,2.287),(-.813,0,1.587)])
    cyl(K,-.813,0,1.31,.194,.581,.029,top=.093)
    dot(Y,0,2.185,.16,-.468)
    draw('fire-extinguisher',.771,-.097)
def icon_cleaning_bucket():
    cyl(K,0,0,.711,.714,1.42,.065,top=.974)
    cyl(G,0,0,1.421,.92,.018)
    ring(C,0,0,1.413,.967,.047)
    arc(M,.039,0,1.269,.975)
    for i in [-1,1]:cyl(Y,i*.965,0,1.266,.096,.144,.026,R)
    cyl(Y,0,0,2.233,.068,.591,.029,R)
    draw('cleaning-bucket',.754,0,.533,.532)
