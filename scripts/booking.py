from studio import *

def badge(x,z,y,r=.4):
    dot(Y,x,z,r,y,.132)
    tick(x,z,y-.079,r*2.7)
def icon_date_picker():
    face(K,0,0,2.11,2.37,0,.356,.151)
    face(C,0,.83,2.104,.281,-.177)
    for x in [-.641,.641]:ring(M,x,0,1.148,.177,.039,R)
    for i in [-1,0,1]:
        for j in range(3):dot(Y if (i,j)==(0,1) else C,i*.574,.314-j*.51,.103,-.196)
    poly(Y,[(0,-.154),(.369,-1.271),(.55,-.879),(1.031,-.827)],-.289,.079)
    draw('date-picker',.718,.076)
def ticket():
    face(K,0,0,2.936,1.539,0,.245,.147)
    for i in range(-3,4):face(C,.633,i*.206,.026,.121,-.133)
    for i in range(6):face(C,.832+i*.081,0,.033 if i%2 else .048,.981,-.137)
def icon_reservation_ticket():
    ticket()
    star(-.412,0,.485,y=-.146)
    draw('reservation-ticket',.797,.183)
def percent(x,z,y):
    for s in [-1,1]:ring(C,x+.267*s,y,z-.291*s,.126,.041,F)
    stroke(Y,.048,[(x-.297,z-.368),(x+.297,z+.368)],y)
def icon_coupon_ticket():
    ticket();percent(-.389,0,-.164);draw('coupon-ticket',.785,-.126)
def invoice():
    face(K,0,0,1.874,2.571,0,.186,.137)
    face(C,0,0,1.616,2.337,-.091)
    for i in range(5):face(K,-.172,.403-i*.228,1.039,.066,-.133,.023)
    face(G,-.375,.819,.631,.163,-.135)
def icon_booking_confirmation():
    invoice()
    badge(.718,-.678,-.249,.584)
    draw('booking-confirmation',.714,-.053)
def icon_invoice():
    invoice()
    for j in range(5):face(K,.587,.403-j*.228,.191,.076,-.133,.023)
    face(Y,.297,-.849,.843,.192,-.145)
    draw('invoice',.714)
def icon_receipt():
    pts=[(-.82,1.239),(.82,1.239)]+[(.82-i*.1025,-1.119-(i%2)*.148) for i in range(17)]
    poly(K,pts)
    cyl(C,0,.031,1.237,.165,1.723,.028,R)
    for i in range(5):
        face(C,-.217,.692-.246*i,.716,.053,-.107)
        face(C,.449,.692-.246*i,.225,.07,-.107)
    face(Y,.236,-.734,.669,.139,-.11)
    draw('receipt',.738,.155)
def card():
    face(K,0,0,2.63,1.685,0,.114,.137)
    face(Y,-.797,.205,.434,.322,-.061,.023,.067)
    for x in [-.903,-.684]:face(M,x,.205,.015,.318,-.079,.01)
    for j in range(4):face(C,-.864+j*.579,-.352,.397,.064,-.064,.021)
    face(G,-.616,-.602,.879,.055,-.064,.021)
def icon_payment_card():
    card()
    for i in range(3):arc(C,.023,.667,.246,.153+i*.101,-.802,.802,-.082)
    draw('payment-card',.779,.086)
def icon_credit_card():
    with group(.206,.167,.275,tilt=.124):
        face(G,0,0,2.632,1.688,0,.117,.148);face(C,0,.396,2.627,.217,-.06)
    card()
    dot(C,.627,.324,.206,-.071)
    dot(Y,.859,.324,.208,-.102)
    draw('credit-card',.763,.106)
def icon_payment_terminal():
    box(K,0,0,0,1.547,.677,2.71,.164)
    face(C,0,.639,1.292,.94,-.337)
    tick(0,.666,-.395,1.274)
    for i in range(3):
        for j in range(4):face(Y if (i,j)==(2,3) else G,i*.425-.425,-.119-j*.296,.344,.205,-.351)
    face(C,0,1.618,1.103,.752,0,.054)
    for z in [1.66,1.805]:face(K,0,z,.729,.049,-.043)
    draw('payment-terminal',.771,-.153,.42,.64)
def wallet():
    face(K,0,0,2.439,1.624,.15,.285,.136)
    for i,m in enumerate([G,C,Y]):
        face(m,-.196,.491-.125*i,1.842,1.117,-.043-i*.087,.086,.102)
    face(K,0,-.165,2.458,1.369,-.287,.157,.154)
    face(M,.957,-.108,.683,.445,-.407,.129,.156)
    dot(C,.844,-.108,.088,-.484)
def icon_wallet():
    wallet();draw('wallet',.751)
def icon_digital_wallet():
    wallet();wifi(-.124,-.495,-.389,1.04);draw('digital-wallet',.759,-.097)
def coin():
    dot(K,0,0,.784,0,.206)
    ring(C,0,-.108,0,.665,.032,F)
    # Rupee symbol in relief.
    for z in [.374,.191]:face(Y,0,z,.543,.064,-.126)
    tube(Y,.038,[(x,-.133,z) for x,z in [(-.11,.376),(.15,.246),(.087,.032),(-.217,-.024),(.171,-.422)]])
def icon_coins():
    with group(-.651,.201,.19,.819,tilt=.14):coin()
    with group(.327,-.192,-.133):coin()
    draw('coins',.774)
def icon_coin_stack():
    for x,n in [(-.518,6),(.697,3)]:
        for j in range(n):cyl(Y if j==2 else K,x,0,j*.218,.615,.199,.028)
        ring(C,x,0,(n-1)*.218+.099,.514,.029)
    with group(.386,-.746,.278,.612,pitch=.194):coin()
    draw('coin-stack',.762,0,.325,.591)
def icon_cash_notes():
    for i in range(7):
        with group(0,0,.078*i,turn=.021*i):
            box(K,0,0,0,2.746,1.321,.068,.033)
    with group(turn=.124):
        box(C,0,0,.519,2.496,1.103,.029)
        box(G,0,0,.54,2.383,1,.029)
        for s in [-1,1]:cyl(C,s*.93,0,.561,.131,.025)
        box(C,0,0,.256,.57,1.433,.679,.061)
        box(Y,0,0,.256,.132,1.454,.696,.034)
    draw('cash-notes',.776,.171,.537,.793)
def tag():
    poly(K,[(-.825,-1.216),(.825,-1.216),(.825,.521),(.224,1.244),(-.224,1.244),(-.825,.521)])
    ring(M,0,0,1.442,.409,.044,(1.218,0,.26))
    dot(C,0,.962,.108,-.096)
def icon_discount_tag():
    tag();percent(0,-.233,-.157);draw('discount-tag',.749,-.542)
def icon_price_tag():
    tag();face(Y,0,-.08,1.61,.252,-.106)
    for j in range(9):face(C,j*.134-.541,-.641,.072 if j%3 else .038,.417,-.118)
    draw('price-tag',.752,.434)
def icon_refund():
    coin();arc(M,.084,0,0,1.111,-2.025,2.922)
    poly(Y,[(-1.442,.457),(-.987,-.149),(-.637,.476)])
    draw('refund')
def icon_qr_code():
    face(K,0,0,2.439,2.439,0,.181,.154)
    for i,j in [(0,0),(0,7),(7,0)]:
        x,z=(i-3.5)*.183,(3.5-j)*.183
        face(C,x,z,.694,.694,-.101)
        face(K,x,z,.452,.452,-.132)
        face(Y,x,z,.234,.234,-.161)
    for i in range(11):
        for j in range(11):
            if ((i<4 or i>6) and j<4) or (i<4 and j>6):continue
            if (i*j+3*i+5*j)%7<4:face(C,(i-5)*.183,(5-j)*.183,.166,.166,-.106,.048,.023)
    draw('qr-code',.696,.086)
def icon_shopping_bag():
    box(K,0,0,.989,2.067,.925,1.978,.074)
    box(D,0,0,1.98,1.921,.782,.018)
    for y in [-.331,.331]:handle(0,y,1.909,.427,.752,C,.051)
    face(Y,0,1.438,.703,.282,-.464)
    draw('shopping-bag',.74,-.097)
