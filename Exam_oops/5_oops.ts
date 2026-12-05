//Demonstrate a program which JavaScript doesn't support multiple inheritance

class Flying {
  fly() {
    console.log("Fish is Flying...");
  }
}

class Swimming {
  swim() {
    console.log("Fish is Swimming...");
  }
}


class Duck extends Flying, Swimming {
  quack() {
    console.log("A Child class cannot extend two classes");
  }
}