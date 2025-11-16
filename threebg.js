
// Calmer THREE.js background: soft grid, tiny dots, slow drift.

const canvas=document.getElementById("bg");
const renderer=new THREE.WebGLRenderer({canvas, antialias:true});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0x0a0f18, 0.006);

const camera=new THREE.PerspectiveCamera(70, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.z=40;

const geometry=new THREE.BufferGeometry();
const pts=[];
const size=150;
for(let x=-size; x<size; x+=7){
  for(let y=-size; y<size; y+=7){
    pts.push(x, y, 0);
  }
}
geometry.setAttribute('position', new THREE.Float32BufferAttribute(pts,3));

const material=new THREE.PointsMaterial({
  color:0x6b8fa6,
  size:0.35,
  opacity:0.7,
  transparent:true
});
const grid=new THREE.Points(geometry, material);
scene.add(grid);

function animate(){
  requestAnimationFrame(animate);
  grid.rotation.x += 0.0002;
  grid.rotation.y += 0.00015;
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", ()=>{
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
});
