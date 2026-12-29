#version 3.7;
// Orthographic cutaway. Pass Declare=Level=0, 1 or 2 and render 16:9 with alpha.
#ifndef (Level) #declare Level=0; #end
#declare Seed=seed(16);
#declare Font="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf";
global_settings {
  assumed_gamma 1 max_trace_level 6
  #if (image_width>800)
    radiosity { count 50 error_bound 1.1 nearest_count 6 recursion_limit 1 minimum_reuse .013 brightness .79 }
  #end
}
camera {
  orthographic location <18,12.58,-32> right 15.2*x up 8.55*y look_at <0,1.28,0>
}
background { rgbt <.94,.94,.94,1> }
light_source { <-10,17,-12> color rgb <1.03,.96,.85> area_light <6,0,0>,<0,0,6>,5,5 adaptive 0 }
light_source { <15,13,-4> color rgb <.57,.62,.7> area_light <4,0,0>,<0,0,4>,4,4 adaptive 0 }
light_source { <0,10,9> color rgb <.58,.53,.42> shadowless }
#default { finish { diffuse .75 ambient .22 specular .14 roughness .07 } }
#declare White=<.91,.889,.826>;
#declare Edge=<.64,.62,.55>;
#declare Wall=<.82,.79,.72>;
#declare Grey=<.18,.215,.21>;
#declare Ink=<.025,.038,.037>;
#declare Pine=<.018,.123,.093>;
#declare Moss=<.09,.202,.125>;
#declare Clay=<.63,.163,.053>;
#declare Oak=<.661,.397,.179>;
#declare Bark=<.19,.095,.044>;
#declare Steel=<.38,.42,.41>;
#macro Block(A,B,C)
  box { A,B pigment { rgb C } }
#end
#macro Rod(A,B,R,C)
  cylinder { A,B,R pigment {rgb C} }
#end
#macro Cushion(A,S,R,C)
  union {
    #local W=S.x/2-R; #local D=S.z/2-R;
    box { <-W,0,-D-R>,<W,S.y,D+R> }
    box { <-W-R,0,-D>,<W+R,S.y,D> }
    #for (I,-1,1,2)
      #for (J,-1,1,2)
        cylinder {<I*W,0,D*J>,<I*W,S.y,D*J>,R}
      #end
    #end
    pigment {rgb C} translate A
  }
#end
#macro Label(Str,Size,Pos,C)
 text { ttf Font Str .025,0 pigment {rgb C} scale Size translate Pos }
#end
#macro Tree(Pos,Size)
 union {
    cone { <0,0,0>,.23, <0,.51,0>,.31 pigment {rgb White} }
    Rod(<0,.51,0>,<0,.52,0>,.29,Bark)
    #for (J,0,4)
      #local Z=rand(Seed)*.33-.165; #local X=rand(Seed)*.33-.165;
      #local Y=.95+rand(Seed)*.97;
      Rod(<0,.5,0>,<X,Y,Z>,.014,Bark)
      #for (I,0,17)
        sphere { 0,1 scale <.065,.19,.018> rotate -30*x rotate rand(Seed)*110*z
         translate <.04,.36*rand(Seed),.19*rand(Seed)> rotate 137*I*y
         translate <X,Y-.24,Z> pigment {rgb Moss*(.32+rand(Seed)*1.12)} }
      #end
    #end
    scale Size translate Pos
 }
#end
#macro Chair(Pos,Angle,C)
 union {
    Rod(<0,.09,0>,<0,.46,0>,.035,Ink)
    #for (I,0,4)
      cylinder {<0,.12,0>,<.28,.055,0>,.019 pigment{rgb Ink} rotate 72*I*y}
      sphere {<.28,.048,0>,.04 pigment{rgb Ink} rotate 72*I*y}
    #end
    Cushion(<0,.43,0>,<.53,.1,.51>,.09,C)
    Rod(<0,.46,-.24>,<0,.81,-.29>,.027,Ink)
    Cushion(<0,.65,-.28>,<.51,.39,.09>,.04,C)
    rotate Angle*y translate Pos
 }
#end
#macro Laptop(Pos)
 union {
   Block(<-.25,0,-.17>,<.25,.025,.17>,Steel)
   Block(<-.22,.024,-.1>,<.22,.028,.08>,Ink)
   box {<-.25,0,-.01>,<.25,.31,.016> pigment {rgb Ink} rotate 12*x translate <0,.02,.17> }
   box {<-.22,.035,-.015>,<.22,.28,-.01> pigment {rgb Steel} rotate 12*x translate <0,.02,.17> }
   translate Pos
 }
#end
// Concrete slab, floor boards and cut walls.
Block(<-6,-.35,-2.8>,<6,0,2.8>,Wall)
Block(<-5.87,-.37,-2.68>,<5.87,-.35,2.65>,Edge)
#for (I,0,33)
  Block(<-5.975+I*.351,0,-2.77>,<-5.628+I*.351,.01,2.8>,<.692,.595,.461>*(.9+.15*rand(Seed)))
#end
Block(<-6,0,2.62>,<6,2.94,2.8>,White)
Block(<-6,0,-2.8>,<-5.82,2.94,2.8>,White)
Block(<-5.82,.01,2.58>,<6,.14,2.63>,Edge)
// Side glazing.
#macro Glass(A,B)
 box {A,B pigment {rgbt <.35,.61,.63,.79>} finish {specular .42 roughness .05 reflection .05} }
#end
#for (I,0,5)
 #local Z=-2.64+.88*I;
 Block(<5.9,0,Z>,<5.99,2.9,Z+.055>,Ink)
 Glass(<5.954,.05,Z+.056>,<5.97,2.81,Z+.88>)
#end
Block(<5.89,2.82,-2.64>,<6,2.94,2.66>,Ink)
Block(<5.89,.01,-2.64>,<6,.11,2.66>,Ink)
// Elevator doors and floor pylon.
Block(<-2.67,0,1.59>,<.23,2.94,2.66>,Wall)
Block(<-2.5,0,1.54>,<-.64,2.45,1.585>,Ink)
#for (I,0,1)
  Block(<-2.42+.86*I,0,1.506>,<-1.58+.86*I,2.34,1.545>,Steel)
#end
Block(<-2.52,0,1.42>,<-.6,.055,1.55>,Grey)
Block(<-1.82,2.56,1.54>,<-1.34,2.76,1.60>,Ink)
Label(str(Level,0,0),.21,<-1.64,2.595,1.533>,White)
Block(<-.47,1.16,1.535>,<-.28,1.58,1.59>,Grey)
Rod(<-.375,1.38,1.51>,<-.375,1.39,1.54>,.042,White)
Block(<.18,0,1.38>,<1.53,2.945,2.68>,Pine)
Label(str(Level,0,0),1.27,<.42,1.26,1.33>,White)
Block(<.44,1.06,1.35>,<1.28,1.081,1.38>,White)
// Stair flight and brass handrail.
#for (I,0,14)
 #local Z=-2.21+.309*I;
 Block(<-5.77,.16*I,Z>,<-4.49,.18*I+.18,Z+.32>,Wall)
 Block(<-5.77,.18*I+.16,Z-.02>,<-4.49,.18*I+.19,Z+.32>,Oak)
 #if (mod(I,2)=0)
   Rod(<-4.52,.18*I+.17,Z>,<-4.52,.18*I+1.01,Z>,.021,Ink)
 #end
#end
Rod(<-4.52,1.01,-2.21>,<-4.52,3.54,2.14>,.037,Bark)
Tree(<-3.63,.01,.95>,1.04)
#macro Entry(X,Num)
  Block(<X,.01,2.52>,<X+1.16,2.41,2.63>,Ink)
  Block(<X+.05,.03,2.49>,<X+1.11,2.35,2.52>,Oak)
  Rod(<X+.98,1.08,2.42>,<X+.98,1.08,2.49>,.047,Ink)
  Block(<X+.8,1.07,2.397>,<X+1,1.113,2.445>,Ink)
  Block(<X+1.26,1.47,2.56>,<X+1.99,1.9,2.61>,Pine)
  Label(Num,.28,<X+1.33,1.565,2.548>,White)
#end
#macro Couch(Pos,C)
 union {
   Cushion(<0,.13,0>,<2.1,.29,.82>,.112,C)
   Cushion(<0,.385,.29>,<2.11,.54,.24>,.114,C)
   #for (I,-1,1,2)
     Cushion(<I*.938,.39,0>,<.234,.29,.8>,.095,C)
     Cushion(<I*.408,.4,-.115>,<.806,.11,.58>,.09,C*1.15)
   #end
   translate Pos
 }
#end
#switch(Level)
 #case(0)
  #for (I,0,20)
   Block(<1.65+.139*I,0,2.53>,<1.73+.139*I,2.94,2.61>,Oak*(.8+rand(Seed)*.25))
  #end
  Label("i",1.3,<2.8,1.5,2.45>,Pine)
  Block(<4.675,.03,2.52>,<5.809,2.35,2.61>,Oak)
  Block(<4.775,1.05,2.45>,<4.96,1.102,2.55>,Ink)
  Block(<1.36,.018,.02>,<4.27,1.02,.92>,Pine)
  Block(<1.3,1.015,-.03>,<4.33,1.09,.96>,White)
  Block(<1.35,.05,.01>,<4.29,.125,.02>,Oak)
  Label("RECEPCE",.28,<1.84,.49,-.015>,White)
  Block(<2.23,1.08,.72>,<2.36,1.52,.79>,Grey)
  Block(<1.88,1.22,.62>,<2.73,1.69,.706>,Ink)
  Tree(<3.88,1.09,.36>,.294)
  Tree(<5.14,.015,-.3>,.91)
  Tree(<-5.19,.01,-2.36>,.89)
  Block(<-3.54,0,-1.7>,<-3.42,1.9,-1.58>,Ink)
  Block(<-4.1,.66,-1.78>,<-2.9,2.2,-1.674>,Pine)
  Label("i",.62,<-3.6,1.61,-1.81>,White)
  #for (I,0,2) Block(<-3.88,.89+.22*I,-1.81>,<-3.17, .94+.22*I,-1.78>,White) #end
  Block(<-3.85,0,-1.92>,<-3.08,.056,-1.36>,Ink)
  #break
 #case(1)
  Entry(1.59,"102")
  Entry(3.83,"103")
  Tree(<5.44,.02,1.2>,.99)
  #for (I,0,1)
    #local X=1.89+I*2;
    Block(<X-.81,.69,-1.46>,<X+.81,.775,-.69>,Oak)
    #for (J,-1,1,2) Block(<X+J*.68,0,-1.37>,<X+J*.68+.046,.7,-.76>,Ink) #end
    Chair(<X,.016,-1.76>,16*I-12,Grey)
    Laptop(<X,.78,-1.063>)
    Tree(<X+.555,.78,-1>,.21)
  #end
  Couch(<-2.95,.003,-.6>,Clay)
  Rod(<-2.93,0,-1.8>,<-2.93,.36,-1.8>,.12,Ink)
  Rod(<-2.93,.36,-1.8>,<-2.93,.405,-1.8>,.424,White)
  Tree(<-4.17,.01,-1.32>,.82)
  #break
 #case(2)
  Entry(1.76,"204")
  Block(<3.96,1.14,2.52>,<5.7,2.28,2.62>,Ink)
  Block(<4.01,1.19,2.508>,<5.65,2.23,2.521>,Grey)
  Tree(<5.55,.02,1.49>,.87)
  Block(<3.76,.68,-1.95>,<4.96,.76,.83>,Oak)
  #for (I,0,2)
    #local Z=-1.52+I*.96;
    Chair(<3.45,.018,Z>,90,Pine)
    Chair(<5.26,.018,Z>,-90,Pine)
  #end
  #for (I,0,1)
    Rod(<4.36,.01,-1.48+I*1.86>,<4.36,.68,-1.48+I*1.86>,.129,Ink)
  #end
  Laptop(<4.05,.76,-1.33>)
  Tree(<4.47,.76,-.28>,.21)
  Block(<.889,0,-1.18>,<.96,2.735,-1.11>,Ink)
  Block(<.889,0,1.38>,<.96,2.735,1.46>,Ink)
  Block(<.889,2.68,-1.15>,<.96,2.74,1.41>,Ink)
  Glass(<.925,0,-1.116>,<.94,2.7,1.39>)
  Tree(<-3.96,.01,-1.88>,1.17)
  Couch(<-2.652,.01,-.43>,Pine)
  #break
#end
