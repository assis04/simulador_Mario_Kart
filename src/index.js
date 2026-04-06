const player1 = {
  NOME: "Mario",
  VELOCIDADE: 4,
  MANOBRABILIDADE: 3,
  PODER: 3,
  PONTOS: 0,
  ITEM: null,
};

const player2 = {
  NOME: "Luigi",
  VELOCIDADE: 3,
  MANOBRABILIDADE: 4,
  PODER: 4,
  PONTOS: 0,
  ITEM: null,
};

async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
  let random = Math.random();
  let result;

  switch (true) {
    case random < 0.33:
      result = "RETA";
      break;
    case random < 0.66:
      result = "CURVA";
      break;
    default:
      result = "CONFRONTO";
  }

  return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
  console.log(
    `${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${
      diceResult + attribute
    }`,
  );
}

async function randomItemBox(character) {
  let random = Math.random();
  let item;

  switch (true) {
    case random < 0.25:
      item = "CASCO";
      console.log(`${character.NOME} encontrou um CASCO! Perdeu 1 ponto! 🐢`);
      if (character.PONTOS > 0) {
        character.PONTOS -= 1;
      }
      break;
    case random < 0.5:
      item = "BOMBA";
      console.log(`${character.NOME} encontrou uma BOMBA! Perdeu 2 pontos! 💥`);
      if (character.PONTOS > 0) {
        character.PONTOS -= 2;
      }
      break;
    default:
      item = "SEM ITEM";
      console.log(`${character.NOME} não encontrou nenhum item!`);
  }
  return item;
}

async function characterFoundItem(character1, character2) {
  let random = Math.random();

  if (random < 0.5) {
    character1.ITEM = await randomItemBox(character1);
    return character1;
  } else {
    character2.ITEM = await randomItemBox(character2);
    return character2;
  }
}

async function playRaceEngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`🏁 Rodada ${round}`);

    // sortear bloco
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    // rolar os dados
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    //teste de habilidade
    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === "RETA") {
      totalTestSkill1 = diceResult1 + character1.VELOCIDADE;
      totalTestSkill2 = diceResult2 + character2.VELOCIDADE;

      await logRollResult(
        character1.NOME,
        "velocidade",
        diceResult1,
        character1.VELOCIDADE,
      );

      await logRollResult(
        character2.NOME,
        "velocidade",
        diceResult2,
        character2.VELOCIDADE,
      );
    }

    if (block === "CURVA") {
      totalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE;
      totalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE;

      await logRollResult(
        character1.NOME,
        "manobrabilidade",
        diceResult1,
        character1.MANOBRABILIDADE,
      );

      await logRollResult(
        character2.NOME,
        "manobrabilidade",
        diceResult2,
        character2.MANOBRABILIDADE,
      );
    }

    if (block === "CONFRONTO") {
      // sortear jogador que encontrou o item
      await characterFoundItem(player1, player2);

      let powerResult1 = diceResult1 + character1.PODER;
      let powerResult2 = diceResult2 + character2.PODER;

      console.log(`${character1.NOME} confrontou com ${character2.NOME}! 🥊`);
      
      await logRollResult(
        character1.NOME,
        "poder",
        diceResult1,
        character1.PODER,
      );

      await logRollResult(
        character2.NOME,
        "poder",
        diceResult2,
        character2.PODER,
      );

      if (powerResult1 > powerResult2 && character1.ITEM === "SEM ITEM") {
        console.log(
          `${character1.NOME} venceu o confronto e recebeu um turbo! Ganhou 1 pontos ${character2.NOME} perdeu 1 ponto 🐢`,
        );
        character2.PONTOS--;
        character1.PONTOS++;
      } else if (powerResult1 > powerResult2 && character1.ITEM === "CASCO") {
        console.log(
          `${character1.NOME} venceu o confronto e recebeu um turbo! Ganhou 1 pontos ${character2.NOME} perdeu 2 ponto 🐢`,
        );
        character2.PONTOS --;
        character1.PONTOS++;
      } else if (powerResult1 > powerResult2 && character1.ITEM === "BOMBA") {
        console.log(
          `${character1.NOME} venceu o confronto e recebeu um turbo! Ganhou 1 pontos ${character2.NOME} perdeu 3 ponto 🐢`,
        );
        character2.PONTOS --;
        character1.PONTOS++;
      }

      if (powerResult2 > powerResult1 && character2.ITEM === "SEM ITEM") {
        console.log(
          `${character2.NOME} venceu o confronto e recebeu um turbo! Ganhou 1 pontos ${character1.NOME} perdeu 1 ponto 🐢`,
        );
        character1.PONTOS--;
        character2.PONTOS++;
      } else if (powerResult2 > powerResult1 && character2.ITEM === "CASCO") {
        console.log(
          `${character2.NOME} venceu o confronto e recebeu um turbo! Ganhou 1 pontos ${character1.NOME} perdeu 2 ponto 🐢`,
        );
        character1.PONTOS --;
        character2.PONTOS++;
      } else if (powerResult2 > powerResult1 && character2.ITEM === "BOMBA") {
        console.log(
          `${character2.NOME} venceu o confronto e recebeu um turbo! Ganhou 1 pontos ${character1.NOME} perdeu 3 ponto 🐢`,
        );
        character1.PONTOS --;
        character2.PONTOS++;
          
      }

      console.log(
        powerResult2 === powerResult1
          ? "Confronto empatado! Nenhum ponto foi perdido"
          : "",
      );
    }

    // verificando o vencedor
    if (totalTestSkill1 > totalTestSkill2) {
      console.log(`${character1.NOME} marcou um ponto!`);
      character1.PONTOS++;
    } else if (totalTestSkill2 > totalTestSkill1) {
      console.log(`${character2.NOME} marcou um ponto!`);
      character2.PONTOS++;
    }

    console.log("-----------------------------");
  }
}

async function declareWinner(character1, character2) {
  console.log("Resultado final:");
  console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);
  console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);

  if (character1.PONTOS > character2.PONTOS)
    console.log(`\n${character1.NOME} venceu a corrida! Parabéns! 🏆`);
  else if (character2.PONTOS > character1.PONTOS)
    console.log(`\n${character2.NOME} venceu a corrida! Parabéns! 🏆`);
  else console.log("A corrida terminou em empate");
}

// Função auto invocada para iniciar a corrida
(async function main() {
  console.log(
    `🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`,
  );

  await playRaceEngine(player1, player2); //Espera ser executado para ir para a proxima Linha
  await declareWinner(player1, player2);
})();
