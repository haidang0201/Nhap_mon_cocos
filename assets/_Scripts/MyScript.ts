import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MyScript')
export class MyScript extends Component {

    @property
    //kieu du lieu
    //number
    score: number = 13;
    //string 
    playerName: string = "Hai Dang";
    //boolean
    isGameOver: boolean = false;
    isDead: boolean = false;
    start() {
        
        
    }
    
    update(deltaTime: number) {
        
    }
}


