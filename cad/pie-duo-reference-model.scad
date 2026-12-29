// PIE DUO — parametric digital-asset reference model
// Units: millimetres as a visual reference scale only.
// NOT a physical manufacturing drawing, not validated for fabrication.
// Exactly two display leaves. No lower/third display.
$fn=48;
overall_w=284; overall_h=190; leaf_t=9;
leaf_w=132; hinge_w=20; bezel=6;
screen_w=120; screen_h=160; screen_z=leaf_t/2+0.2;
gold=[0.82,0.61,0.22]; glass=[0.34,0.78,0.83,0.30];
dark=[0.035,0.055,0.09]; screen=[0.08,0.15,0.24];
module rounded_box(x,y,z,r){
  minkowski(){cube([x-2*r,y-2*r,z-2*r],center=true);sphere(r=r);}
}
module leaf(xpos){
  translate([xpos,0,0]){
    color(glass) rounded_box(leaf_w,overall_h,leaf_t,3);
    color(gold) translate([0,0,leaf_t/2+0.4]) rounded_box(leaf_w-3,overall_h-3,0.7,2);
    color(dark) translate([0,0,leaf_t/2+0.9]) rounded_box(screen_w+2,screen_h+2,0.8,2);
    color(screen) translate([0,0,screen_z+1.0]) cube([screen_w,screen_h,0.4],center=true);
    // Inner bezel accent, not a separate screen.
    color(gold) translate([0,0,screen_z+1.25]) difference(){
      cube([screen_w+4,screen_h+4,0.25],center=true);
      cube([screen_w,screen_h,0.4],center=true);
    }
  }
}
module hinge(){
  color(gold) translate([0,0,0]) rotate([90,0,0]) cylinder(h=overall_h-8,d=10,center=true);
  for(y=[-75:25:75]) color([0.55,0.58,0.62]) translate([0,y,0]) rotate([90,0,0]) cylinder(h=7,d=12,center=true);
}
module pie_duo_open(){
  leaf(-(hinge_w/2+leaf_w/2));
  leaf( (hinge_w/2+leaf_w/2));
  hinge();
}
module controller(){
  color(dark) translate([0,-125,-3]) rounded_box(145,58,18,8);
  color(gold) translate([0,-125,6.2]) rounded_box(138,51,1,7);
  color([0.1,0.14,0.2]) translate([-47,-125,7]) cylinder(h=2,d=22,center=true);
  color([0.1,0.14,0.2]) translate([47,-125,7]) cylinder(h=2,d=22,center=true);
  color(gold) for(x=[-12,0,12]) translate([x,-125,7]) cylinder(h=2,d=5,center=true);
}
module cartridge(){
  color([0.12,0.72,0.78,0.48]) rounded_box(32,44,7,3);
  color(gold) translate([0,0,3.8]) rounded_box(25,36,0.7,2);
}
module vault(){
  color([0.65,0.9,0.94,0.22]) rounded_box(40,54,12,4);
  color(gold) translate([0,0,6.2]) difference(){
    rounded_box(38,52,0.8,3);
    cube([32,46,2],center=true);
  }
}
module accessory_layout(){
  translate([-90,-205,0]) controller();
  for(i=[0:2]) translate([95+i*48,-185,0]) { cartridge(); translate([0,-58,0]) vault(); }
}
pie_duo_open();
accessory_layout();
