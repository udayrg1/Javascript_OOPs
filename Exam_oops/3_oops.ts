interface CannonPrinter{
    canon(): void;
}
interface HpPrinter{
    hp(): void;
}
interface EpsonPrinter{
    epson(): void;
}

class Printers implements CannonPrinter, HpPrinter, EpsonPrinter{
    
    canon(): void{
        console.log("Canon Printer is printing documents...");
    }

    hp(): void{
        console.log("HP Printer is printing documents...");
    }

    epson(): void{
        console.log("Epson Printer is printing documents...");
    }
}

let C = new Printers();
C.canon();
C.hp();
C.epson();