class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    //trasnformando em arrays ja prontos e separados por virgula
    const listaBrinquedosPessoa1 = brinquedosPessoa1.split(',');
    const listaBrinquedosPessoa2 = brinquedosPessoa2.split(',');
    const listaAnimais = ordemAnimais.split(',');

    const ANIMAIS = {
      //criaçâo de dicionario dos animais
      Rex: { tipo: "cao", brinquedos: ["RATO","BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA","LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA","RATO","LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO","BOLA"] },
      Bola: { tipo: "cao", brinquedos: ["CAIXA","NOVELO"] },
      Bebe: { tipo: "cao", brinquedos: ["LASER","RATO","BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE","RATO"] }
    };
    //brinquedos validos
    const BRINQUEDOS_VALIDOS = ["RATO","BOLA","NOVELO","LASER","CAIXA","SKATE"];
    //verificando se tem animal duplicado ou se ele existe nos animais validos
    if (this.temDuplicado(listaAnimais) || !listaAnimais.every(a => ANIMAIS[a])) {
      return { erro: "Animal inválido" };
    }

    if (
      //verificando se nao tem brinquedos duplicados
      this.temDuplicado(listaBrinquedosPessoa1) ||
      this.temDuplicado(listaBrinquedosPessoa2) ||
      !listaBrinquedosPessoa1.every(b => BRINQUEDOS_VALIDOS.includes(b)) ||
      !listaBrinquedosPessoa2.every(b => BRINQUEDOS_VALIDOS.includes(b))
    ) {
      return { erro: "Brinquedo inválido" };
    }
    //amrmazenando resultados e contando quantos animais a pessoa adotou 
    const resultado = [];
    let contadorP1 = 0;
    let contadorP2 = 0;
    //verificando se pode adotar
    for (const animal of listaAnimais) {
      const dadosAnimal = ANIMAIS[animal];

      const podeP1 = this.podeAdotar(dadosAnimal, listaBrinquedosPessoa1, listaAnimais, listaBrinquedosPessoa2);
      const podeP2 = this.podeAdotar(dadosAnimal, listaBrinquedosPessoa2, listaAnimais, listaBrinquedosPessoa1);
      // vendo  se os dois podem 
      if (podeP1 && podeP2) {
        resultado.push(`${animal} - abrigo`);
        continue;
      }
      // se pessoa 1 pode e ainda não tem 3 animais
      if (podeP1 && contadorP1 < 3) {
        contadorP1++;
        resultado.push(`${animal} - pessoa 1`);
        continue;
      }

      if (podeP2 && contadorP2 < 3) {
        contadorP2++;
        resultado.push(`${animal} - pessoa 2`);
        continue;
      }
      //volta pro abrigo
      resultado.push(`${animal} - abrigo`);
    }

    resultado.sort((a,b) => a.localeCompare(b));
    return { lista: resultado };
  }
  //verificando se tem itens duplicados
  temDuplicado(lista) {
    return new Set(lista).size !== lista.length;
  }
  // vendo se os brinquedos favoritos aparecem na ordem 
  ehSubsequencia(favoritos, brinquedosPessoa) {
    let i = 0;
    for (const b of brinquedosPessoa) {
      if (b === favoritos[i]) {
        i++;
        if (i === favoritos.length) return true;
      }
    }
    return false;
  }
  // verificando se pode adotar o animal
  podeAdotar(animal, brinquedosPessoa, listaAnimais, brinquedosOutraPessoa) {
    if (animal.tipo === "jabuti") {
      return listaAnimais.length > 1;
    }
    // vendo se a sequência de brinquedos ta certa
    const atende = this.ehSubsequencia(animal.brinquedos, brinquedosPessoa);
     //adicionando a regra do gato de nao dividir o brinquedo
    if (animal.tipo === "gato") {
      const outraPessoaAtende = this.ehSubsequencia(animal.brinquedos, brinquedosOutraPessoa);
      if (atende && outraPessoaAtende) return false;
    }

    return atende;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
