// Dont repeat yourself
// DPY

function moveForward()
{
  console.log("Move Forward");
}
 function turnRight() {
   console.log("Turn Right");
 }

 function walkThreeSteps(){
  moveForward();
  moveForward();
  moveForward();
}

  function turnAround() {
    turnRight();
    turnRight();
  }


  function turnLeft () {
    turnRight();
    turnRight();
    turnRight();
  }



  walkThreeSteps();
  turnAround();
  walkThreeSteps();
  turnLeft();
walkThreeSteps();
turnLeft();
moveForward();
turnAround();
moveForward();

