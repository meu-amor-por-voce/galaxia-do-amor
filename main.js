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

// --- AS FRASES ROMÂNTICAS LONGAS ---
const palavras = [
    "Eu te amo para sempre, meu amor",
    "Você é a minha razão de viver",
    "Cada dia ao seu lado é um presente",
    "Meu coração é todo seu, minha princesa",
    "Você é o meu universo inteiro",
    "Nada nesse mundo se compara a você",
    "Te amo mais do que ontem e menos que amanhã",
    "Você é o sonho que eu nunca quero acordar",
    "Minha vida sem você não faz sentido",
    "Obrigado por existir e me fazer feliz",
    "Para sempre juntos, minha alma gêmea",
    "Você é a luz que ilumina o meu caminho",
    "Meu amor por você é infinito como o espaço",
    "Cada estrela no céu lembra o brilho do seu olhar",
    "Você é o melhor presente que a vida me deu"
];

// --- AS FOTOS (foto1 até foto20) ---
const listaFotos = [];
for (let i = 1; i <= 20; i++) {
    listaFotos.push(`imagens/foto${i}.jpg`);
}

// Função para carregar textura
const carregadorTextura = new THREE.TextureLoader();

// 1. Criar as fotos espalhadas na galáxia
listaFotos.forEach((caminho) => {
    carregadorTextura.load(caminho, (textura) => {
        const proporcao = textura.image.width / textura.image.height;
        const altura = 2.5; // Tamanho da foto na galáxia
        const largura = altura * proporcao;

        const geometriaPlano = new THREE.PlaneGeometry(largura, altura);
        const materialFoto = new THREE.MeshBasicMaterial({ 
            map: textura, 
            transparent: true,
            opacity: 0.9,
            side: THREE.DoubleSide
        });
        
        const fotoMesh = new THREE.Mesh(geometriaPlano, materialFoto);
        
        // Distribuição em espiral
        const raio = Math.random() * 15 + 5; 
        const angulo = Math.random() * Math.PI * 4;
        const yOffset = (Math.random() - 0.5) * 8;

        fotoMesh.position.set(
            Math.cos(angulo) * raio,
            yOffset,
            Math.sin(angulo) * raio
        );

        // Faz a foto olhar para o centro
        fotoMesh.lookAt(0, yOffset, 0);
        
        grupoGalaxia.add(fotoMesh);
    });
});

// 2. Criar as frases flutuantes
function criarTexto(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    div.style.color = '#ffb3cc';
    div.style.fontFamily = "'Playfair Display', serif";
    div.style.fontSize = '16px';
    div.style.fontWeight = 'bold';
    div.style.textShadow = '0 0 10px #ff4d88';
    div.style.whiteSpace = 'nowrap';
    return new CSS2DObject(div);
}

const numFrases = 100; // Quantidade de frases espalhadas
for (let i = 0; i < numFrases; i++) {
    const raio = Math.random() * 18 + 2; 
    const angulo = Math.random() * Math.PI * 4;
    const yOffset = (Math.random() - 0.5) * 10;

    const x = Math.cos(angulo) * raio;
    const z = Math.sin(angulo) * raio;
    const y = yOffset;

    const palavraAleatoria = palavras[Math.floor(Math.random() * palavras.length)];
    const textoObj = criarTexto(palavraAleatoria);
    textoObj.position.set(x, y, z);
    grupoGalaxia.add(textoObj);
}

// 3. O Coração Central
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

// Animação
const relogio = new THREE.Clock();
function animar() {
    requestAnimationFrame(animar);
    const tempo = relogio.getElapsedTime();
    
    // Efeito de pulsar
    const escala = 1.5 + Math.sin(tempo * 3) * 0.1;
    coracaoCentral.scale.set(escala, escala, 1);

    grupoGalaxia.rotation.y += 0.0015;
    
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
