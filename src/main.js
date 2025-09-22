import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 0, 5);

const renderer = new THREE.WebGLRenderer({canvas});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablePan = true;
controls.panSpeed = 0.5;
controls.enableZoom = true;
controls.zoomSpeed = 0.5;
controls.enableRotate = true;
controls.rotateSpeed = 0.5;

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshLambertMaterial({ color: 0x00ff00, emissive: 0x072534 });
const cube = new THREE.Mesh(geometry, material);
cube.position.set(-1, 0, 0);
scene.add(cube);

const geometry1 = new THREE.BoxGeometry();
const material1 = new THREE.MeshLambertMaterial({ color: 0x00ff00, emissive: 0x072534 });
const cube1 = new THREE.Mesh(geometry1, material1);
cube1.position.set(1, 0, 0);
scene.add(cube1);

const cubes = [cube, cube1];

const light = new THREE.SpotLight(0xffffff, 100);
light.position.set(5, 5, 5);
scene.add(light);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const oneINtersect = []

window.addEventListener("mousemove", (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);
  const intersects = raycaster.intersectObjects(cubes);

  // for (let obj of cubes) {
  //   obj.material.color.set(0x00ff00);
  // }

  // for (let i = 0; i < intersects.length; i++) {
  //   intersects[i].object.material.color.set("red");
  // }
  if(intersects.length>0){
    if(oneINtersect.length<1){
      oneINtersect.push(intersects[0])
    }
    oneINtersect[0].object.material.color.set("white")
    gsap.to(oneINtersect[0].object.scale,{
      duration:0.5,
      x:1.5,
      y:1.5,
      z:1.5
    })
        
    }else if(oneINtersect!==undefined){
          oneINtersect[0].object.material.color.set("red")
          gsap.to(oneINtersect[0].object.scale,{
          duration:0.5,
          x:1,
          y:1,
          z:1
           })
          oneINtersect.shift()
  }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
