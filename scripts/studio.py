"""Render the Hosteller icons with Python 3.11, bpy 4.3, numpy 1.26 and Pillow.
Run from project root. Optional arguments are asset slugs.
"""
import sys, os
from math import pi, sin, cos
from pathlib import Path
import bpy as b
from mathutils import Vector
from PIL import Image
from previews import preview

b.ops.wm.read_factory_settings(use_empty=True)
scene = b.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = int(os.getenv('SAMPLES', '24'))
scene.cycles.max_bounces = 4
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_percentage = 100
scene.render.resolution_x = scene.render.resolution_y = int(os.getenv('RES', '960'))
scene.view_settings.view_transform = 'Khronos PBR Neutral'
scene.world = b.data.worlds.new('Softbox')
scene.world.color = (.36,.36,.37)
mesh = b.ops.mesh
F = (pi/2,0,0)
R = (0,pi/2,0)

def material(name, color, fade=None, rough=.334, metal=.13):
    m=b.data.materials.new(name)
    m.use_fake_user=True
    m.use_nodes=True
    nodes=m.node_tree.nodes
    shader=nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=(*color,1)
    shader.inputs['Roughness'].default_value=rough
    shader.inputs['Specular IOR Level'].default_value=.41
    shader.inputs['Metallic'].default_value=metal
    link=m.node_tree.links.new
    tex=nodes.new('ShaderNodeTexNoise')
    tex.inputs['Scale'].default_value=155
    bump=nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value=.064
    bump.inputs['Distance'].default_value=.008
    link(tex.outputs['Fac'],bump.inputs['Height'])
    link(bump.outputs['Normal'],shader.inputs['Normal'])
    if fade:
        coord=nodes.new('ShaderNodeTexCoord')
        xyz=nodes.new('ShaderNodeSeparateXYZ')
        ramp=nodes.new('ShaderNodeValToRGB')
        ramp.color_ramp.elements[0].color=(*fade,1)
        ramp.color_ramp.elements[1].color=(*color,1)
        link(coord.outputs['Generated'],xyz.inputs[0])
        link(xyz.outputs['Z'],ramp.inputs[0])
        link(ramp.outputs[0],shader.inputs['Base Color'])
    return m

K=material('Ink',(.043,.043,.044),(.021,.021,.022))
C=material('Cream',(.889,.831,.712), rough=.38, metal=0)
Y=material('Sun',(1,.718,.002),rough=.267)
D=material('Carbon',(.018,.017,.017))
G=material('Graphite',(.066,.065,.063),rough=.293,metal=.27)
T=material('Smoked clay',(.02,.019,.018),(.078,.075,.071))
U=material('Smoked foot',(.078,.075,.071),(.128,.12,.108))

# Satin metal edges and dark optical glass catch the strip softboxes.
M=material('Anodised ink',(.081,.079,.078),rough=.247,metal=.68)
I=material('Ivory diffuser',(.94,.861,.737),rough=.46,metal=0)
diffuser=I.node_tree.nodes.get('Principled BSDF')
diffuser.inputs['Emission Color'].default_value=(1,.897,.735,1)
diffuser.inputs['Emission Strength'].default_value=.39
L=material('Smoked lens',(.029,.03,.033),rough=.168,metal=.27)

def finish(m, bevel=0, rot=None):
    o=b.context.object
    o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    if bevel:
        mod=o.modifiers.new('Clay edge','BEVEL')
        mod.width=bevel*.67
        mod.segments=8
        mod.harden_normals=True
        o.modifiers.new('Soft normals','WEIGHTED_NORMAL')
    if rot: o.rotation_euler=rot
    return o

def box(m,x,y,z,w,d,h,r=.08,rot=None):
    mesh.primitive_cube_add(size=1,location=(x,y,z))
    o=b.context.object
    o.scale=w,d,h
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(m,min(r,min(w,d,h)*.49),rot)

def ball(m,x,y,z,w,d=None,h=None,rot=None):
    mesh.primitive_uv_sphere_add(segments=64,ring_count=40,location=(x,y,z))
    b.context.object.scale=w,d or w,h or w
    return finish(m,0,rot)

def cyl(m,x,y,z,r,h,e=.045,rot=None,top=None):
    mesh.primitive_cone_add(vertices=96,radius1=r,radius2=r if top is None else top,depth=h,location=(x,y,z))
    return finish(m,min(e,h*.48,r*.45),rot)

def ring(m,x,y,z,r,t,rot=None):
    mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=96,minor_segments=24,location=(x,y,z))
    return finish(m,0,rot)

def tube(m,r,points,smooth=True):
    c=b.data.curves.new('Cord','CURVE')
    c.dimensions='3D'
    c.bevel_depth=r
    c.bevel_resolution=6
    c.use_fill_caps=True
    s=c.splines.new('BEZIER' if smooth else 'POLY')
    pts=s.bezier_points if smooth else s.points
    pts.add(len(points)-1)
    for p,v in zip(pts,points):
        if smooth:
            p.co=v
            p.handle_left_type=p.handle_right_type='AUTO'
        else: p.co=(*v,1)
    c.materials.append(m)
    scene.collection.objects.link(b.data.objects.new('Cord',c))

def line(m,r,*points):
    tube(m,r,points,False)
    for p in points: ball(m,*p,r)

def aim(o,target):
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()

# Optical adjustments: narrow silhouettes need more room in the frame.
# Positive roll lifts the right edge without foreshortening one side.
FRAMING = {
    'binoculars':(.709,0), 'guitar':(.791,-.683), 'chat-bubble':(.745,.023),
    'bunk-bed':(.722,0), 'travel-backpack':(.709,.049), 'camera':(.759,.065),
    'reception-bell':(.713,.036), 'washing-machine':(.7,0), 'room-key':(.784,-.456),
    'suitcase':(.796,.047), 'bus':(.759,0), 'passport':(.766,-.152),
    'coffee-mug':(.795,.195), 'camping-lantern':(.767,.055),
    'booking-calendar':(.684,.048), 'clock':(.712,-.074), 'gift-box':(.694,0),
    'support-headset':(.774,-.119), 'laptop':(.757,0), 'desk-lamp':(.809,-.085),
    'megaphone':(.786,.23), 'podcast-microphone':(.782,-.092), 'lock':(.727,.09),
    'loading-hourglass':(.741,-.117), 'search-magnifying-glass':(.765,.04)
}

def render(name,angle=.396,elev=.353):
    coverage,roll=FRAMING[name]
    target=Path(os.environ.get('CLAY_OUT','public/icons/3d'))/(name+'.png')
    b.ops.object.camera_add(location=(10*sin(angle),-10*cos(angle),10*elev))
    cam=scene.camera=b.context.object
    cam.data.type='ORTHO'
    aim(cam,(0,0,0))
    cam.rotation_euler.rotate_axis("Z",-roll)
    b.context.view_layer.update()
    deps=b.context.evaluated_depsgraph_get()
    coords=[]
    for obj in list(scene.objects):
        if obj==cam: continue
        ev=obj.evaluated_get(deps)
        tr=cam.matrix_world.inverted() @ ev.matrix_world
        coords.extend(tr @ v.co for v in ev.to_mesh().vertices)
        ev.to_mesh_clear()
    lo,hi=[Vector([f(axis) for axis in zip(*coords)]) for f in [min,max]]
    center=cam.matrix_world @ ((lo+hi)/2)
    scale=cam.data.ortho_scale=max((hi-lo).xy)/coverage
    cam.location+=center
    for pos,power,size,color in [
        ((-.85,-1.04,1.28),75,1.63,(1,.967,.932)),
        ((1.21,-.72,.49),25,1.48,(.88,.93,1)),
        ((.68,.84,1.09),71,.99,(1,.976,.94)),
        ((-1.15,.25,.45),18,.146,(1,.974,.932)),
        ((1.27,-.426,1.2),18,.185,(.945,.972,1))]:
        b.ops.object.light_add(type='AREA',location=center+Vector(pos)*scale)
        light=b.context.object
        light.data.energy=0.379*power*scale**2
        light.data.shape='RECTANGLE'
        light.data.size_y=(1.74 if size<.2 else size*.82)*scale
        light.data.size=size*scale
        light.data.color=color
        aim(light,center)
    # A reflected strip of light defines the lens without painted highlights.
    if name in {'binoculars','camera','search-magnifying-glass','washing-machine','laptop','bus','monitor','desktop-computer','video-camera','binocular-viewfinder'}:
        pos=Vector((-.77-sin(angle),-1.77,.49-1.8*elev))
        b.ops.object.light_add(type='AREA',location=center+pos*scale)
        strip=b.context.object
        strip.data.energy=8*scale**2
        strip.data.diffuse_factor=0
        strip.data.shape='RECTANGLE'
        strip.data.size=.223*scale
        strip.data.size_y=1.46*scale
        aim(strip,center)
        strip.rotation_euler.rotate_axis("Z",.51)
    scene.render.filepath=str(target.resolve())
    b.ops.render.render(write_still=True)
    im=Image.open(target).convert('RGBA')
    im.resize((768,768),Image.Resampling.LANCZOS).save(target)
    if not os.getenv("CLAY_OUT"): preview(target)
    b.ops.object.select_all(action='SELECT')
    b.ops.object.delete()
    b.data.orphans_purge(do_recursive=True)

def plaque(m, x, y, z, contour, depth, edge):
    """Extrude an XZ contour. A slim rim and a generous corner radius are independent."""
    n=len(contour)
    vertices=[(u,v,w) for v in [-depth/2,depth/2] for u,w in contour]
    faces=[list(range(n)), list(reversed(range(n,2*n)))]
    faces.extend((j,j+n,(j+1)%n+n,(j+1)%n) for j in range(n))
    data=b.data.meshes.new('Pressed clay')
    data.from_pydata(vertices,[],faces)
    o=b.data.objects.new('Pressed clay',data)
    scene.collection.objects.link(o)
    o.location=(x,y,z)
    b.context.view_layer.objects.active=o
    o=finish(m,min(edge,depth*.48))
    o.modifiers[0].use_clamp_overlap=False
    o.modifiers[0].angle_limit=.27
    return o

def panel(m,x,y,z,w,d,h,r=.1,edge=.03):
    r=min(r,w*.499,h*.499)
    corners=[(1,1),(-1,1),(-1,-1),(1,-1)]
    path=[]
    for i,(sx,sz) in enumerate(corners):
        for j in range(13):
            a=(i+j/12)*pi/2
            path.append((sx*(w/2-r)+r*cos(a),sz*(h/2-r)+r*sin(a)))
    return plaque(m,x,y,z,path,d,edge)

def contour(knots):
    # Closed Catmull-Rom curve for flowing outlines.
    v=list(map(Vector,knots))
    path=[]
    for i in range(len(v)):
        a,b1,c,d=[v[j%len(v)] for j in range(i-1,i+3)]
        for j in range(10):
            t=j/10
            path.append(tuple((2*b1+(c-a)*t+(2*a-5*b1+4*c-d)*t*t+(-a+3*b1-3*c+d)*t**3)*.5))
    return path

def camera():
    box(K,0,0,0,2.488,.859,1.497,.173)
    box(C,0,0,.531,2.495,.869,.384,.113)
    box(K,.127,0,.776,.898,.626,.267,.074)
    panel(L,.127,-.318,.819,.478,.036,.103,.023)
    cyl(M,-.8,0,.742,.218,.097,.021)
    cyl(Y,-.8,0,.821,.187,.079,.013)
    panel(L,.909,-.443,.521,.326,.035,.171,.041)
    for m,y,r,d in [(M,-.458,.702,.146),(K,-.617,.654,.218),(Y,-.749,.64,.063),
                    (K,-.843,.631,.147),(M,-.94,.611,.052),(D,-.983,.537,.055)]:
        cyl(m,.131,y,-.088,r,d,.016,F)
    ball(L,.131,-.998,-.088,.466,.097,.466)
    cyl(Y,-.88,-.442,.103,.073,.032,.01,F)
    render('camera')


def bunk_bed():
    for x in [-1.45,1.45]:
        for y in [-.676,.676]:
            box(K,x,y,1.46,.103,.103,2.92,.036)
        for z in [.56,1.81,2.81]:
            box(K,x,0,z,.096,1.386,.109,.029)
    for y in [-.64,.64]:
        box(K,0,y,2.81,2.94,.091,.092)
    box(K,0,0,.22,2.88,1.44,.44)
    for x in [-.69,.69]:
        box(G,x,-.724,.22,1.31,.07,.33)
        box(D,x,-.77,.29,.36,.05,.06)
    for z in [.47,1.72]:
        box(K,0,0,z,2.915,1.431,.121)
        box(C,0,0,z+.14,2.78,1.36,.165,.053)
        box(Y,-1.111,-.191,z+.397,.204,.742,.467,.094,(0,.38,0))
        box(G,.91,0,z+.273,.72,1.34,.102)
        for j in range(4):
            x=.473+j*.089
            tube(C,.051,[(x,-.71,z+1.066),(.612+.03*(j-2),-.72,z+.47),(x,-.72,z+.12)])
        box(Y,.612,-.73,z+.47,.254,.151,.084)
    for x in [.82,1.36]:
        line(K,.039,(x,-.737,.45),(x,-.737,2.34))
    for j in range(5):
        line(Y,.026,(.82,-.737,.613+.397*j),(1.36,-.737,.613+.397*j))
    tube(K,.033,[(-1.38,-.7,2.36),(-.35,-.7,2.36),(.09,-.7,2.31),(.15,-.7,1.79)])
    render('bunk-bed',-.364,.283)

def reception_bell():
    cyl(K,0,0,.07,1.186,.133,.052)
    cyl(C,0,0,.168,1.124,.097,.026)
    cyl(M,0,0,.238,1.071,.078,.022)
    cyl(D,0,0,.301,.716,.093)
    dome=ball(K,0,0,.414,.997,.997,1.024)
    for vertex in dome.data.vertices:
        if vertex.co.z<0:
            vertex.co.z*=.06
    cyl(K,0,0,.44,1.014,.147,.024)
    cyl(C,0,0,.373,1.041,.055,.017)
    cyl(M,0,0,1.438,.173,.061,.019)
    cyl(C,0,0,1.535,.084,.219)
    cyl(Y,0,0,1.655,.298,.104,.03)
    render('reception-bell',.396,.287)


def washing_machine():
    box(K,0,0,1.21,2.104,1.54,2.42,.134)
    panel(C,0,-.763,2.02,1.829,.105,.392,.071,.035)
    panel(G,-.477,-.834,2.03,.572,.059,.145,.064)
    cyl(K,.09,-.851,2.02,.151,.136,.052,F)
    line(C,.018,(.091,-.921,2.068),(.091,-.921,2.128))
    for x,m in [(.454,Y),(.699,Y)]:cyl(m,x,-.827,2.025,.073,.041,.019,F)
    cyl(D,0,-.789,.967,.779,.132,.051,F)
    cyl(C,0,-.872,.967,.691,.118,.052,F)
    cyl(K,0,-.947,.967,.612,.138,.06,F)
    ball(L,0,-.984,.967,.527,.105,.527)

    panel(Y,.635,-.974,.968,.161,.103,.551,.037,.049)
    render('washing-machine')


def room_key():
    ring(K,0,0,.939,.466,.105,F)
    ring(M,0,-.063,.939,.466,.047,F)
    panel(K,0,0,.414,.382,.18,.246,.064,.029)
    panel(C,0,0,-.344,.216,.109,1.312,.033,.019)
    for z,w in [(-.632,.208),(-.934,.289)]:
        panel(C,.097+w/2,0,z,w,.11,.132,.024,.014)
    panel(Y,0,0,.257,.323,.208,.131,.032)
    ring(M,-.459,0,1.29,.224,.036,(1.17,.6,.331))
    panel(K,-.842,-.084,.489,.647,.119,1.429,.157,.039).rotation_euler.y=.362
    cyl(Y,-.994,-.153,.119,.099,.024,.011,F)
    cyl(M,-.634,-.149,1.037,.072,.02,.008,F)
    render('room-key',.297,.299)


def handle(x,y,z,w,h,m=K,t=.066):
    tube(m,t,[(x-w,y,z),(x-w,y,z+h*.77),(x-w*.74,y,z+h),(x+w*.74,y,z+h),(x+w,y,z+h*.77),(x+w,y,z)])

def travel_backpack():
    handle(0,.028,2.077,.239,.354,C,.052)
    for x in [-.56,.56]:
        tube(G,.073,[(x,.28,1.936),(x,.793,1.489),(x,.731,.544),(x,.223,.216)])
        box(K,x*1.53,.02,.57,.361,.673,.939,.139)
        box(C,x*1.53,.02,.861,.373,.689,.101)
    box(K,0,0,1.12,1.739,1.146,2.248,.417)
    panel(G,0,-.582,.614,1.453,.413,.886,.159,.111)
    panel(C,0,-.796,.79,1.238,.034,.063,.02)
    panel(Y,.433,-.823,.692,.087,.04,.234,.022)
    panel(C,0,-.509,1.706,1.687,.346,.722,.188,.068)
    panel(K,0,-.523,1.807,1.704,.374,.794,.193,.097)
    for x in [-.453,.453]:
        panel(C,x,-.717,1.709,.173,.045,.658,.027)
        panel(Y,x,-.751,1.503,.259,.059,.199,.034)
        panel(K,x,-.782,1.504,.127,.019,.041,.026)
    panel(C,0,-.792,.462,.301,.024,.113,.021)
    render('travel-backpack')


def suitcase():
    for x in [-.627,.627]:
        for y in [-.346,.346]:
            cyl(D,x,y,.142,.131,.131,.036,R)
            cyl(M,x*1.096,y,.142,.077,.031,.016,R)
    for x in [-.306,.306]: cyl(M,x,.143,2.718,.037,.957)
    box(K,0,.143,3.213,.756,.124,.123,.051)
    box(K,0,0,1.32,1.784,1.081,2.21,.217)
    box(M,0,0,1.32,1.795,.047,2.229,.022)
    for j in range(9):
        panel(G,(j-4)*.16,-.544,1.319,.047,.036,1.863,.022,.016)
    handle(0,-.149,2.398,.266,.113,t=.037)
    box(C,0,0,1.408,1.802,1.143,.359,.048)
    panel(Y,.228,-.588,1.408,.398,.059,.295,.032)
    panel(K,.228,-.619,1.408,.193,.013,.038,.017)
    render('suitcase',.452,.315)


def bus():
    box(K,0,0,1.068,3.468,1.745,1.777,.219)
    box(K,0,0,1.862,3.335,1.656,.261,.126)
    panel(L,1.695,0,1.307,1.396,.114,.829,.092,.033).rotation_euler.z=pi/2
    for x in [-1.162,-.396,.37,1.136]:
        panel(L,x,-.865,1.323,.667,.048,.747,.074)
    box(C,0,0,1.756,3.484,1.754,.124,.043)
    panel(C,0,-.874,.727,2.996,.048,.147,.061)
    panel(Y,0,-.875,.852,2.971,.047,.092,.043)
    for x in [-1.036,1.036]:
        for y in [-.824,.824]:
            for m,r,d in [(D,.396,0),(C,.267,.126),(G,.126,.15)]:
                cyl(m,x,y*(1+d),.401,r,.218,.054,F)
    for y in [-.524,.524]:
        cyl(Y,1.741,y,.728,.154,.107,.043,R)
        box(K,1.552,y*1.786,1.36,.134,.188,.277)
    box(C,1.729,0,.48,.145,1.436,.153)
    for z in [.651,.772]:box(D,1.735,0,z,.548,.025,.043)
    render('bus',.67,.354)


def passport():
    panel(K,0,.097,0,1.876,.069,2.41,.129,.016)
    for j in range(4):
        panel(C,.031,.038-j*.043,0,1.751,.041,2.315,.106,.011)
    panel(K,0,-.147,0,1.876,.069,2.41,.129,.016)
    box(K,-.851,-.025,0,.177,.317,2.418,.082)
    ring(C,.079,-.184,.147,.514,.03,F)
    tube(C,.019,[(.079+.245*sin(j*pi/12),-.19,.147+.5*cos(j*pi/12)) for j in range(25)])
    for z in [-.192,.192]:
        line(C,.019,(-.388,-.191,.147+z),(.546,-.191,.147+z))
    panel(Y,.079,-.191,-.713,.917,.028,.117,.032)
    render('passport',.563,.373)


def coffee_mug():
    tube(M,.068,[(.564,0,2.371),(1.043,0,2.325),(1.12,0,2.185),
                 (1.12,0,1.381),(1.051,0,1.228),(.6,0,1.191)])
    cyl(U,0,0,.581,.476,1.16,.068,top=.523)
    cyl(T,0,0,1.763,.692,1.548,.121,top=.765)
    cyl(M,0,0,2.49,.769,.087,.01)
    cyl(Y,0,0,2.55,.774,.061,.011)
    cyl(C,0,0,2.644,.784,.139,.035)
    cyl(C,0,0,2.731,.719,.069,.021)
    ring(C,0,0,2.769,.681,.018)
    box(K,.04,0,2.789,1.19,.248,.061,.026)
    cyl(Y,-.355,0,3.167,.061,.741,.006)
    cyl(D,-.355,0,3.538,.048,.002)
    render('coffee-mug',.343,.474)


def camping_lantern():
    tube(M,.028,[(-.64,0,1.72),(-.74,0,2.37),(0,0,2.9),(.74,0,2.37),(.64,0,1.72)])
    cyl(Y,0,0,.101,.814,.041,.009)
    cyl(K,0,0,.27,.826,.517,.046,top=.685)
    cyl(G,0,0,.506,.717,.112)
    cyl(C,0,0,1.17,.513,1.32,.223)
    for x in [-.65,.65]:
        tube(M,.054,[(x*.78,0,.305),(x,0,.67),(x,0,1.52),(x*.75,0,1.89)])
    for i in [1,-1]:
        tube(M,.016,[(i*.423*cos(a),-.583*sin(a),.493+1.248*j/16)
                     for j in range(17) for a in [.79+j*(pi-1.58)/16]])
    cyl(K,0,0,1.864,.831,.437,.038,top=.358)
    cyl(K,0,0,2.171,.312,.245,.028)
    cyl(Y,0,-.746,.272,.131,.128,.016,F)
    box(D,0,-.812,.27,.019,.019,.126)
    render('camping-lantern')

def binoculars():
    panel(K,0,0,.059,1.576,.714,.25,.097,.04)
    cyl(M,0,0,.131,.172,.901,.024,F)
    for i in range(6):
        cyl(K,0,i*.078-.249,.131,.184,.028,.009,F)
    cyl(Y,0,-.45,.131,.143,.048,.012,F)
    for x in [-.63,.63]:
        cyl(K,x,.02,0,.556,2.01,.051,(-pi/2,0,0),.347)
        cyl(C,x,-.566,0,.526,.287,.012,F)
        cyl(Y,x,-.741,0,.537,.079,.012,F)
        cyl(K,x,-.921,0,.561,.301,.031,F)
        cyl(M,x,-1.069,0,.516,.044,.011,F)
        cyl(D,x,-1.092,0,.472,.047,.012,F)
        ball(L,x,-1.096,0,.429,.087,.429)
        cyl(G,x,.922,0,.371,.138,.018,F)
        cyl(C,x,1.102,0,.313,.241,.033,F)
        cyl(K,x,1.313,0,.364,.238,.044,F)
    render('binoculars',0,.781)


def guitar():
    side=[(0,0),(.487,.108),(.759,.444),(.766,.898),(.53,1.316),
          (.604,1.755),(.411,2.004),(0,2.094)]
    shape=contour(side+[(-x,z) for x,z in side[-2:0:-1]])
    plaque(K,0,0,0,shape,.397,.037)
    for m,y,s in [(C,-.205,.982),(K,-.224,.937)]:
        plaque(m,0,y,0,[(x*s,1+(z-1)*s) for x,z in shape],.026,.011)
    panel(M,0,-.167,2.654,.241,.191,1.89,.047,.028)
    panel(K,0,-.16,3.64,.346,.205,.63,.056,.024)
    for j in range(3):
        for x in [-.223,.223]:cyl(Y,x,-.16,3.441+j*.181,.054,.132,.023,R)
    cyl(C,0,-.244,1.218,.289,.024,.011,F)
    cyl(D,0,-.259,1.218,.241,.021,.009,F)
    panel(Y,0,-.253,.599,.564,.068,.116,.031)
    for j in range(6):box(K,0,-.267,2.002+j*.217,.235,.016,.021)
    for i in range(6):
        x=(i-2.5)*.041
        line(C,.006,(x*1.39,-.29,.597),(x,-.283,3.525))
    render('guitar',.29,.227)


def booking_calendar():
    panel(K,0,0,0,2.397,.169,2.021,.148,.047)
    for j in range(3):
        panel(C,0,-.105-j*.048,-.132,2.286,.044,1.622,.096,.018)
    panel(K,0,-.239,-.105,2.263,.049,1.592,.09,.019)
    for x in [-.681,.681]:
        ring(Y,x,-.065,.956,.203,.038,R)
    for i in range(4):
        for j in range(3):
            x,z=(i-1.5)*.497,.34-j*.441
            if (i,j)==(2,1):
                cyl(Y,x,-.282,z,.192,.052,.017,F)
                line(K,.019,(x-.09,-.317,z),(x-.036,-.317,z-.074),(x+.098,-.317,z+.068))
            else: panel(C,x,-.273,z,.227,.032,.179,.029,.009)
    render('booking-calendar',.48,.388)


def gift_box():
    box(K,0,0,.742,1.981,1.832,1.462,.067)
    box(K,0,0,1.572,2.061,1.913,.289,.05)
    for z,w,d,h in [(.72,2.007,1.865,1.408),(1.584,2.081,1.939,.296)]:
        box(C,0,0,z,.239,d,h,.023)
        box(C,0,0,z,w,.239,h,.023)
    for s in [-1,1]:
        # Flat folded ribbon loops, extruded toward the viewer.
        outer=contour([(0,0),(.38,.4),(.728,.484),(.792,.284),(.593,.112)])
        left=[(s*x,z) for x,z in outer]
        inner=[(s*(.43+.874*(x-.43)),.249+.85*(z-.249)) for x,z in outer]
        data=b.data.curves.new('Ribbon','CURVE')
        data.dimensions='2D'
        data.extrude=.066
        data.bevel_depth=.008
        data.bevel_resolution=3
        for loop in [left,inner[::-1]]:
            spline=data.splines.new('POLY')
            spline.points.add(len(loop)-1)
            for vertex,(u,v) in zip(spline.points,loop):vertex.co=(u,v,0,1)
            spline.use_cyclic_u=True
        data.materials.append(Y)
        ribbon=b.data.objects.new('Ribbon',data)
        scene.collection.objects.link(ribbon)
        ribbon.rotation_euler=F
        ribbon.location=(0,0,1.706)
    box(Y,0,0,1.839,.257,.254,.219,.054)
    render('gift-box')


def clock():
    cyl(K,0,0,0,1.133,.499,.103,F)
    cyl(C,0,-.249,0,1.038,.067,.019,F)
    cyl(K,0,-.282,0,.916,.036,.011,F)
    for j in range(12):
        a=j*pi/6
        box(C,.778*sin(a),-.305,.778*cos(a),.032,.028,.131 if j%3==0 else .084,.009,(0,a,0))
    line(C,.037,(-.387,-.334,.22),(0,-.334,0),(.463,-.334,.482))
    line(Y,.015,(.427,-.381,-.495),(-.087,-.381,.104))
    cyl(Y,0,-.382,0,.091,.053,.015,F)
    for s in [-1,1]:
        ball(K,s*.861,0,1.012,.478,.237,.181,(0,s*.678,0))
        line(M,.054,(s*.495,0,.685),(s*.806,0,1.04))
        line(M,.063,(s*.477,0,-.811),(s*.714,0,-1.184))
    cyl(Y,0,0,1.15,.164,.113,.022)
    render('clock')


def chat_bubble():
    path=[]
    for i,(sx,sz) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
        for j in range(13):
            a=(i+j/12)*pi/2
            path.append((sx*.969+.337*cos(a),sz*.41+.337*sin(a)))
        if i==2:
            path.extend([(-.795,-.747),(-.795,-1.084),(-.745,-1.109),(-.336,-.747)])
    reply=[(-x*.93,z*.947) for x,z in reversed(path)]
    plaque(C,.183,.135,.179,reply,.157,.024)
    plaque(K,-.226,-.077,-.106,path,.191,.043)
    for i in [-1,0,1]:
        cyl(Y if i==1 else C,i*.49-.226,-.184,-.103,.179,.044,.017,F)
    render('chat-bubble',.535,.38)


def support_headset():
    for y in [-.118,.118]:
        tube(M,.039,[(1.121*cos(j*pi/24),y,1.182*sin(j*pi/24)) for j in range(25)])
    for j in range(3):
        tube(K,.078,[(1.101*cos(i*pi/24),(j-1)*.102,1.14*sin(i*pi/24)) for i in range(5,20)])
    for s in [-1,1]:
        box(M,s*1.123,0,-.136,.09,.324,.579,.041)
        box(Y,s*1.123,0,.037,.111,.337,.104,.035)
        cyl(K,s*1.036,0,-.764,.546,.302,.088,R)
        cyl(C,s*.823,0,-.764,.521,.217,.097,R)
        cyl(D,s*.719,0,-.764,.364,.051,.024,R)
        cyl(M,s*1.191,0,-.764,.438,.057,.02,R)
        cyl(G,s*1.222,0,-.764,.396,.017,.007,R)
    tube(M,.033,[(1.24,0,-.764),(1.248,-.514,-.889),(.961,-1.034,-1.042),(.424,-1.269,-1.079)])
    cyl(K,1.241,0,-.764,.099,.06,.014,R)
    panel(Y,.385,-1.251,-1.079,.419,.132,.135,.065,.034).rotation_euler.z=.231
    render('support-headset')


def laptop():
    box(K,0,0,.056,3,1.99,.112,.051)
    box(M,0,0,.111,2.981,1.962,.021,.01)
    box(C,0,-.994,.081,.505,.01,.025)
    lean=-.187
    for mat,y,w,d,h,r in [(K,.943,3,.099,1.92,.119),(L,.891,2.843,.022,1.731,.072)]:
        panel(mat,0,y+.176,1.052,w,d,h,r).rotation_euler.x=lean
    cyl(Y,0,1.034,1.056,.288,.032,.01,(pi/2+lean,0,0))
    line(K,.029,(-.129,1.009,1.046),(-.041,.996,.963),(.145,1.026,1.163))
    box(G,0,-.61,.128,.997,.534,.017,.008)
    for j in range(4):
        for i in range(10):
            box(Y if (j,i)==(0,9) else C,i*.265-1.192,j*.227-.143,.14,.228,.181,.041,.018)
    render('laptop',.504,.573)


def desk_lamp():
    # Spun shade, flush diffuser and a single bent arm.
    cyl(K,0,0,.083,.833,.091,.032)
    cyl(G,0,0,.029,.754,.037,.014)
    cyl(Y,.411,0,.143,.114,.058,.014)
    tube(M,.061,[(.411,0,.139),(.411,0,1.926),(.337,0,2.194),
                  (.127,0,2.347),(-.559,0,2.584)])
    tilt=(0,.364,0)
    def shade(m,z,r,h,e,top=None):
        cyl(m,-.56+sin(.364)*z,0,2.584+cos(.364)*z,r,h,e,tilt,top)
    shade(K,0,.229,.573,.032)
    shade(Y,.272,.232,.064,.013)
    shade(M,.329,.061,.074,.014)
    shade(K,-.493,.875,.487,.025,.217)
    shade(I,-.747,.854,.031,.009)
    shade(Y,-.731,.878,.024,.01)
    render('desk-lamp',-.51,.072)


def megaphone():
    box(K,-.63,0,-.664,.292,.318,1.223,.063,(0,-.219,0))
    box(Y,-.415,0,-.589,.132,.187,.171,.037)
    cyl(K,-.859,0,0,.367,.94,.065,R)
    cyl(Y,-.362,0,0,.368,.139,.016,R)
    cyl(K,.361,0,0,.332,1.289,.038,R,.91)
    ring(K,1.001,0,0,.877,.048,R)
    cyl(C,1.015,0,0,.841,.019,.009,R)
    cyl(M,1.092,0,0,.267,.211,.054,R,.163)
    cyl(Y,1.202,0,0,.136,.029,.009,R)
    render('megaphone',.49,.252)


def podcast_microphone():
    cyl(K,0,0,.053,.77,.106,.034)
    cyl(Y,0,0,.081,.774,.028,.009)
    cyl(M,0,0,.543,.061,.921)
    cyl(K,0,0,.219,.136,.199,.026)
    tube(K,.057,[(-.693,0,2),(-.693,0,1.19),(-.524,0,.954),(0,0,.903),
                (.524,0,.954),(.693,0,1.19),(.693,0,2)])
    cyl(K,0,0,2,.504,1.767,.238)
    for x in [-.628,.628]:
        cyl(M,x,0,1.897,.118,.358,.018,R)
        cyl(Y,x*1.287,0,1.897,.088,.048,.015,R)
    for j in range(5):
        for s in [-1,1]:
            tube(C,.032,[(s*.501*sin(a*.119),-.501*cos(a*.119),2.027+j*.139) for a in range(2,12)])
    cyl(C,0,0,1.842,.509,.097,.009)
    cyl(Y,0,-.503,1.573,.106,.039,.011,F)
    render('podcast-microphone')


def lock():
    tube(C,.101,[(-.542,0,1.396),(-.542,0,2.105)]+
         [(.542*cos(i*pi/40),0,2.11+.542*sin(i*pi/40)) for i in range(40,-1,-1)]+
         [(.542,0,2.105),(.542,0,1.396)],False)
    for x in [-.542,.542]:cyl(M,x,0,1.505,.152,.086,.013)
    panel(K,0,0,.789,1.893,.664,1.433,.198,.071)
    panel(M,0,0,.154,1.88,.66,.157,.069,.023)
    panel(Y,0,-.342,.668,.124,.029,.371,.051)
    cyl(Y,0,-.34,.906,.174,.035,.012,F)
    render('lock',.511,.347)


def loading_hourglass():
    for z in [.081,2.682]:
        cyl(K,0,0,z,.933,.145,.036)
        cyl(M,0,0,z,.941,.037,.011)
    for i in range(3):
        a=pi/2+i*2*pi/3
        x,y=.801*cos(a),.801*sin(a)
        cyl(M,x,y,1.389,.044,2.584)
        for z in [.203,2.56]:cyl(Y,x,y,z,.063,.099,.021)
    for flip in [1,-1]:
        # Narrow waist and inset cuffs keep the two halves aligned.
        cyl(C,0,0,1.38+flip*.53,.061,1.058,.048,(0,0 if flip>0 else pi,0),.596)
        cyl(K,0,0,1.38+flip*1.039,.558,.344,.043,(0,0 if flip>0 else pi,0),.715)
        cyl(M,0,0,1.38+flip*1.193,.724,.096,.027)
    cyl(M,0,0,1.38,.085,.059,.009)
    cyl(Y,0,0,.562,.55,.085,.016,top=.503)
    render('loading-hourglass',.201,.324)


def search_magnifying_glass():
    ring(K,-.4,0,.4,.812,.081,F)
    ring(C,-.4,-.037,.4,.731,.044,F)
    ball(L,-.4,0,.4,.728,.147,.728)
    tilt=(0,-pi/4,0)
    cyl(M,.297,0,-.297,.084,.324,.013,tilt)
    cyl(Y,.463,0,-.463,.149,.218,.013,tilt)
    cyl(K,.901,0,-.901,.148,1.097,.039,tilt)
    cyl(C,.552,0,-.552,.15,.095,.011,tilt)
    cyl(M,1.283,0,-1.283,.138,.05,.015,tilt)
    render('search-magnifying-glass',.484,.41)


# Common construction tools. X runs across the face, -Y points toward the viewer.
from mathutils import Matrix
from contextlib import contextmanager

@contextmanager
def group(x=0,y=0,z=0,scale=1,tilt=0,turn=0,pitch=0):
    previous=set(scene.objects)
    yield
    b.context.view_layer.update()
    tr=Matrix.Translation((x,y,z)) @ Matrix.Rotation(turn,4,'Z') @ Matrix.Rotation(tilt,4,'Y') @ Matrix.Rotation(pitch,4,'X') @ Matrix.Scale(scale,4)
    for o in set(scene.objects)-previous:
        o.matrix_world=tr @ o.matrix_world

def face(m,x,z,w,h,y=-.22,d=.055,r=.06):
    return panel(m,x,y,z,w,d,h,r,.027)

def dot(m,x,z,r,y=-.24,d=.06):
    return cyl(m,x,y,z,r,d,.024,F)

def poly(m,points,y=0,d=.2,e=.024):
    if sum(x*v-z*u for (x,z),(u,v) in zip(points,points[1:]+points[:1]))<0:
        points=points[::-1]
    return plaque(m,0,y,0,points,d,e)

def stroke(m,r,coords,y=-.275):
    line(m,r,*[(x,y,z) for x,z in coords])

def tick(x,z,y,scale=1,m=K):
    stroke(m,.043*scale,[(x-.192*scale,z),(x-.057*scale,z-.125*scale),(x+.215*scale,z+.158*scale)],y)

def arc(m,r,x,z,radius,a=0,end=pi,y=0):
    tube(m,r,[(x+radius*cos(a+(end-a)*i/32),y,z+radius*sin(a+(end-a)*i/32)) for i in range(33)],False)

def star(x,z,r,m=Y,y=-.26,n=5,ratio=.49):
    poly(m,[(x+r*t*sin(i*pi/n),z+r*t*cos(i*pi/n)) for i in range(2*n) for t in [ratio if i%2 else 1]],y,.068,.015)

def wifi(x,z,y,s=1):
    for i,m in enumerate([C,C,C]):
        arc(m,.045*s,x,z,(.27+i*.224)*s,.78,2.36,y)
    dot(Y,x,z,.086*s,y)

def draw(name,coverage=.746,roll=0,angle=.396,elev=.353):
    FRAMING[name]=(coverage,roll)
    render(name,angle,elev)
