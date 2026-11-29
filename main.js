import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

// Cena, Câmera e Renderizadores
const cena = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 15, 25);

const renderizador = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderizador.setSize(window.innerWidth, window.innerHeight);
renderizador.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderizador.domElement);

const renderizadorTexto = new CSS2DRenderer();
renderizadorTexto.setSize(window.innerWidth, window.innerHeight);
renderizadorTexto.domElement.style.position = 'absolute';
renderizadorTexto.domElement.style.top = '0px';
renderizadorTexto.domElement.style.pointerEvents = 'none'; 
document.body.appendChild(renderizadorTexto.domElement);

const controles = new OrbitControls(camera, renderizador.domElement);
controles.enableDamping = true;
controles.dampingFactor = 0.05;
controles.maxDistance = 60;
controles.minDistance = 5;
controles.autoRotate = true;
controles.autoRotateSpeed = 0.8;

// Luzes
const luzAmbiente = new THREE.AmbientLight(0xffffff, 0.4);
cena.add(luzAmbiente);
const luzPonto = new THREE.PointLight(0xff4d88, 2, 100);
luzPonto.position.set(0, 10, 0);
cena.add(luzPonto);

const grupoGalaxia = new THREE.Group();
cena.add(grupoGalaxia);

// AS FRASES (Mude aqui)
const palavras = [
    "TE AMO", "MEU AMOR", "PARA SEMPRE", "MINHA VIDA", 
    "NENÉM", "MEU MUNDO", "PRINCESA", "AMOR ETERNO", 
    "FELIZ ANIVERSÁRIO", "CÚMPLICES", "MEU UNIVERSO", 
    "SAUDADE", "BEIJOS", "SEMPRE JUNTOS"
];

// Partículas (Poeirinha da galáxia)
function criarParticula() {
    const geometria = new THREE.SphereGeometry(0.1, 8, 8);
    const material = new THREE.MeshBasicMaterial({ color: 0xff4d88 });
    return new THREE.Mesh(geometria, material);
}

// Criar Textos
function criarTexto(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    div.style.color = '#ffb3cc';
    div.style.fontFamily = "'Playfair Display', serif";
    div.style.fontSize = '14px';
    div.style.fontWeight = 'bold';
    div.style.textShadow = '0 0 10px #ff4d88';
    div.style.whiteSpace = 'nowrap';
    return new CSS2DObject(div);
}

// Espalhar na galáxia
const numPontos = 600;
for (let i = 0; i < numPontos; i++) {
    const raio = Math.random() * 15 + 2; 
    const angulo = Math.random() * Math.PI * 4;
    const offsetY = (Math.random() - 0.5) * 5;

    const x = Math.cos(angulo) * raio;
    const z = Math.sin(angulo) * raio;
    const y = offsetY;

    const particula = criarParticula();
    particula.position.set(x, y, z);
    grupoGalaxia.add(particula);

    if (i % 20 === 0) {
        const palavraAleatoria = palavras[Math.floor(Math.random() * palavras.length)];
        const textoObj = criarTexto(palavraAleatoria);
        textoObj.position.set(x, y + 0.5, z);
        grupoGalaxia.add(textoObj);
    }
}

// Coração Central
const formatoCoracao = new THREE.Shape();
formatoCoracao.moveTo(0, 0);
formatoCoracao.bezierCurveTo(0, 0, -0.5, -1, -2, -2);
formatoCoracao.bezierCurveTo(-4, -3, -4, 1, -4, 1);
formatoCoracao.bezierCurveTo(-4, 3, -2, 4.5, 0, 6);
formatoCoracao.bezierCurveTo(2, 4.5, 4, 3, 4, 1);
formatoCoracao.bezierCurveTo(4, 1, 4, -3, 2, -2);
formatoCoracao.bezierCurveTo(0.5, -1, 0, 0, 0, 0);

const geometriaCoracao = new THREE.ShapeGeometry(formatoCoracao);
const materialCoracao = new THREE.MeshBasicMaterial({ 
    color: 0xff0044, 
    transparent: true, 
    opacity: 0.9,
    side: THREE.DoubleSide 
});
const coracaoCentral = new THREE.Mesh(geometriaCoracao, materialCoracao);

coracaoCentral.scale.set(1.5, 1.5, 1.5);
coracaoCentral.rotation.z = Math.PI; 
coracaoCentral.position.set(0, 8, 0);
cena.add(coracaoCentral);

const relogio = new THREE.Clock();

function animar() {
    requestAnimationFrame(animar);
    const tempo = relogio.getElapsedTime();
    
    // Efeito de pulsar
    const escala = 1.5 + Math.sin(tempo * 3) * 0.1;
    coracaoCentral.scale.set(escala, escala, 1);

    grupoGalaxia.rotation.y += 0.002;
    
    controles.update();
    renderizador.render(cena, camera);
    renderizadorTexto.render(cena, camera);
}
animar();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderizador.setSize(window.innerWidth, window.innerHeight);
    renderizadorTexto.setSize(window.innerWidth, window.innerHeight);
});

// Botão de entrar
document.getElementById('btn-entrar').addEventListener('click', () => {
    document.getElementById('tela-inicial').classList.add('escondido');
    
    // Toca a música
    const musica = document.getElementById('musica-fundo');
    if(musica) {
        musica.play();
    }
});
