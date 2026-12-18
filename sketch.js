//FINALMENTE TRABALHEI!! 🥹🥹
//quando eu ficar bom vou fazer um joginho top


//T-Rex 
let trex;
let trexRunning;
let trexCollided;

//Chão
let ground;
let groundImage;
let invisibleGround;

//Nuvens
let cloud;
let cloudImage;
let cloudsGroup;

//obstáculos
let obstacle;
let obstacle1,obstacle2,obstacle3,obstacle4,obstacle5,obstacle6;
let obstaclesGroup;

//pontuação
let score = 0;

// contador de checkpoint
let nextCheckPoint;

//constante
const PLAY = 1;
const END = 0;

//game State
let gameState = PLAY;

//derrota
let gameOver;
let gameOverImg;

//restart
let restart;
let restartImg;

//sons
let jumpSound;
let checkPointSound;
let dieSound; 

//pré carregamentos
function preload(){
  trexRunning = loadAnimation ("trex1.png","trex2.png","trex3.png");
  trexCollided = loadAnimation ("trex_collided.png");
  
  groundImage = loadImage("ground2.png");
  
  cloudImage = loadImage("cloud.png");
  
  obstacle1 = loadImage("obstacle1.png");
  obstacle2 = loadImage("obstacle2.png");
  obstacle3 = loadImage("obstacle3.png");
  obstacle4 = loadImage("obstacle4.png");
  obstacle5 = loadImage("obstacle5.png");
  obstacle6 = loadImage("obstacle6.png");
  
  gameOverImg = loadImage("gameOver.png");
  restartImg = loadImage("restart.png");
  
  jumpSound = loadSound("jump.mp3");
  checkPointSound = loadSound("checkPoint.mp3");
  dieSound = loadSound("die.mp3");  
}
  

//configuração inicial
function setup(){
  createCanvas(windowWidth,windowHeight);

  //sprite do T-Rex
  trex = createSprite (50,height-60,20,50); 
  trex.addAnimation ("running",trexRunning);
  trex.addAnimation ("collided",trexCollided);
  trex.scale = 0.9;
  trex.x = 50;

  //sprite do Chão
  ground = createSprite(width/2,height-74,400,20);
  ground.addImage("ground", groundImage);
  ground.scale = 1.7;
  //chão invisível
  invisibleGround = createSprite(width/2,height-10,width,125);
  invisibleGround.visible = false;

  obstaclesGroup = new Group();
  cloudsGroup = new Group();

  gameOver = createSprite(width/2,height/2-10);
  gameOver.addImage(gameOverImg);
  gameOver.scale = 0.9;

  restart = createSprite(width/2,height/2+40);
  restart.addImage(restartImg);
  restart.scale = 0.8;
  
  trex.debug = true;
  trex.setCollider("circle",0,0,40);  
}

//desenha os paranaue tudo
function draw(){
  background ("white");

  text("score: "+ score,width-300,50);
  
  if(gameState === PLAY){
    //movimentação do chão
    ground.velocityX = -(4+3*score/1000);
    
    //atualização da pontuação e checkpoint
    score +=Math.max(1,Math.floor(getFrameRate()/60));
    if(score>nextCheckPoint){
      nextCheckPoint += 1000;
      checkPointSound.play();      
    }
    
    if(ground.x < 0){
      ground.x = ground.width/2;
    }
   
    //pulo
    if(touches.length >0 || KeyDown("space") && trex.y >= height - 125) { 
      trex.velocityY = -16;
      jumpSound.play();
      touches = [];
    }
    
    //gravidade
    trex.velocityY += 0.8;
    
    //nuvem 
    spawnClouds();
    //obstáculos 
    spawnObstacles();
    if(obstacleGroup.isTouching(trex)){
      dieSound.play();
      gameState = END;
    }
    
    //gameOver e restart invisível 
    gameOver.visible = false;
    restart.visible = false;   
  }
    
  else if(gameState === END){
    
    ground.velocityX = 0;
    
    obstaclesGroup.setVelocityXEach(0);
    cloudsGroup.setVelocityXEach(0);
    
    trex.changeAnimation("collided",trexCollided);
    
    obstaclesGroup.setLifetimeEach(-1);
    cloudsGroup.setLifetimeEach(-1);
    
    trex.velocityY = 0;
    
    gameOver.visible = true;
    restart.visible = true;
    
    if(touches.length >0 || mausePressedOver(restart)){
      reset();
      touches = [];
      
    }
  }
  
  //colisão com chão
  trex.collide(invisibleGround);
  
  drawSprites();
}

function spawnClouds(){
  if(frameCount % 60 === 0){
    cloud = createSprite(width + 5,height + 120, 40, 10);
    cloud.velocityX = -3;
    cloud.addImage(cloudImage);
    cloud.scale = 0.8;
    
    cloud.y = Math.round (random(10,60));
    
    cloud.depth = trex.depth;
    trex.depth += 1;
    
    cloud.lifetime = 600/3;
    
    cloudsGroup.add(cloud);
  }
}

function spawnObstacles(){
  if(frameCount % 160 === 0){
    obstacle = createSprite(width + 5,height - 105,10,40);
    let velocidade = -(4+3*score/1000);
    obstacle.velocityX = velocidade;
    
    
    let rand = Math.round(random(1,6));
    
    switch (rand){
      case 1:
        obstacle.addImage(obstacle1);
        break;
      case 2:
        obstacle.addImage(obstacle2);
        break;
      case 3:
        obstacle.addImage(obstacle3);
        break;
      case 4:
        obstacle.addImage(obstacle4);
        break;
      case 5:
        obstacle.addImage(obstacle5);
        break;
      case 6:
        obstacle.addImage(obstacle6);
        break;
      default:
        break;
    }
    
    obstacle.scale = 0.9;
    
    obstacle.lifetime = width/velocidade;
  
    obstacleGroup.add(obstacle);  
  }  
}

function reset(){
  gameState = PLAY;
  
  gameOver.visible = false;
  restart.visible = false;
  
  obstaclesGroup.destroyEach();
  cloudsGroup.destroyEach();
  
  trex.changeAnimation("running", trexRunning);
  
  score = 0;
}


