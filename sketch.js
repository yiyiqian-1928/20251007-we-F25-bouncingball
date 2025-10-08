let x,y,d,r,g,b,xDir,yDir,speed,colorAdjust;

function setup() {
// Create a canvas that fills the entire browser window
createCanvas(windowWidth, windowHeight);

x = width/2;
y = height/2;
d = random(30,100);

xDir = (-1,1);
yDir = (-1,1);

speed = 3;

r = 242;
g = 193;
b = 58;

}

function draw() {
 background(90,105,157,10);

 r = random(10,255);
 g = random(10,255);
 b = random(10,255);

 fill(r,g,b);
 noStroke();
circle(x,y,d);

//keep inside bounds
if((x > width)||(x < 0))
{
xDir = -xDir;
}
if((y > height)||(y < 0))
{
  yDir = -yDir;
}

x += xDir*speed;
y += yDir*speed;


}

