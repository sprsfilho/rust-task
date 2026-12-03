use std::io::{self, Write};

fn main() {
    println!("======================");
    println!("       RUST TASK");
    println!("======================");


    print!("Digite seu nome: ");
    io::stdout().flush().unwrap();

    let mut nome = String::new();

    io::stdin()
        .read_line(&mut nome)
        .expect("Erro ao ler o nome");

    print!("Digite sua idade: ");
    io::stdout().flush().unwrap();

    let mut idade = String::new();

    io::stdin()
        .read_line(&mut idade)
        .expect("Erro ao ler a idade");

    let idade: u32 = idade
        .trim()
        .parse()
        .expect("Digite uma idade valida");

    let idade_futura = idade + 10;

    println!("\n======================");
    println!("       RESULTADO");
    println!("======================");

    println!("Ola, {}!", nome.trim());
    println!("Voce tem {} anos.", idade);
    println!("Daqui a 10 anos voce tera {} anos!", idade_futura);
}