
import { Question } from './types';

// Helper for Kobun Vocab
const createKobunQ = (id: string, word: string, meaning: string, distinct: string = ''): Question => {
  // User requested to remove content in parentheses (Kanji) from the question text generally,
  // but we add it back if 'distinct' is provided to differentiate homonyms (e.g. あふ).
  const displayWord = distinct ? `${word}（${distinct}）` : word;
  const questionText = `「${displayWord}」の意味は？`;
  
  return {
    id: `kobun-${id}`,
    category: 'ハイレベル古語',
    questionText,
    answer: meaning,
    status: 'unmemorized',
    streak: 0,
    lastReview: 0,
    hints: [],
  };
};

// Helper for Grammar
const createGrammarQ = (id: string, connection: string, word: string, meaning: string, detailHint: string): Question => ({
  id: `grammar-${id}`,
  category: '古文文法・助動詞',
  questionText: `【${word}】（${connection}）の意味は？`,
  answer: meaning,
  status: 'unmemorized',
  streak: 0,
  lastReview: 0,
  hints: [detailHint, `${meaning.split(/[・、]/).length}つの意味があります`],
});

export const KOBUN_DATA: Question[] = [
  createKobunQ('001', 'かたらふ', '話し合う'),
  createKobunQ('002', 'しのぶ', '恋心を隠す'),
  createKobunQ('003', 'いらふ', '返事をする'),
  createKobunQ('004', 'すむ', '結婚する'),
  createKobunQ('005', 'こうず', '疲れ果てる'),
  createKobunQ('006', 'あふ', '結婚する', '会・逢'), // Added distinction
  createKobunQ('007', 'あふ', '耐える', '敢'),     // Added distinction
  createKobunQ('008', 'さはる', 'さしつかえる'),
  createKobunQ('009', 'うつろふ', '心変わりする'),
  createKobunQ('010', 'うれふ', '悲しみなげく'),
  createKobunQ('011', 'かきくらす', '心を暗くする'),
  createKobunQ('012', 'あくがる', '心がさまよい出る'),
  createKobunQ('013', 'しほたる', '涙を流す'),
  createKobunQ('014', 'わく', '理解する'),
  createKobunQ('015', 'とぶらふ', '訪れる'),
  createKobunQ('016', 'まうく', '準備する'),
  createKobunQ('017', 'もてなす', '振る舞う'),
  createKobunQ('018', 'ねぶ', '成長する'),
  createKobunQ('019', 'ならふ', '慣れる'),
  createKobunQ('020', 'すさぶ', '勝手気ままに〜する'),
  createKobunQ('021', 'かこつ', '不平を言う'),
  createKobunQ('022', 'やむ', '止まる'),
  createKobunQ('023', 'すまふ', '抵抗する'),
  createKobunQ('024', 'おきつ', '前もって決めておく'),
  createKobunQ('025', 'たばかる', '計画を立てる'),
  createKobunQ('026', 'むすぶ', '両手で掬う'),
  createKobunQ('027', 'ときめく', '時流に乗って栄える'),
  createKobunQ('028', 'つつむ', '遠慮する'),
  createKobunQ('029', 'ためらふ', '落ち着かせる'),
  createKobunQ('030', 'やすらふ', 'ためらう'),
  createKobunQ('031', 'しる', '治める'),
  createKobunQ('032', 'うるせし', '賢明だ'),
  createKobunQ('033', 'らうらうじ', '巧みだ'),
  createKobunQ('034', 'こころやすし', '安心だ'),
  createKobunQ('035', 'くまなし', 'かけているところがない'),
  createKobunQ('036', 'をさをさし', 'しっかりしている'),
  createKobunQ('037', 'つきづきし', 'ふさわしい'),
  createKobunQ('038', 'まばゆし', '美しい'),
  createKobunQ('039', 'かたじけなし', 'おそれ多い'),
  createKobunQ('040', 'あたらし', '惜しい'),
  createKobunQ('041', 'ねたし', 'しゃくにさわる'),
  createKobunQ('042', 'むくつけし', '気味が悪い'),
  createKobunQ('043', 'さがなし', '性格が悪い'),
  createKobunQ('044', 'いぶせし', '気がかりだ'),
  createKobunQ('045', 'こちたし', 'うるさい'),
  createKobunQ('046', 'あいなし', '気に入らない'),
  createKobunQ('047', 'つれなし', '冷淡だ'),
  createKobunQ('048', 'おほけなし', '身の程知らずだ'),
  createKobunQ('049', 'いふかひなし', '言っても仕方がない'),
  createKobunQ('050', 'ずちなし・すべなし', 'どうしようもない'),
  createKobunQ('051', 'まさなし', 'よくない'),
  createKobunQ('052', 'いぎたなし', '寝坊だ'),
  createKobunQ('053', 'よしなし', '理由がない'),
  createKobunQ('054', 'しどけなし', 'だらしない'),
  createKobunQ('055', 'つたなし', '下手だ'),
  createKobunQ('056', 'ひとわろし', 'みっともない'),
  createKobunQ('057', 'ところせし', 'いっぱいだ'),
  createKobunQ('058', 'いたし', 'たいそう'),
  createKobunQ('059', 'さうなし', '並ぶものがない'),
  createKobunQ('060', 'はかなし', '頼りない'),
];

export const GRAMMAR_DATA: Question[] = [
  createGrammarQ('001', '未然形接続', 'る・らる', '受身・尊敬・自発・可能', '受身（レル・ラレル）・尊敬（ナサル・お…ニナル）・自発（自然ト…）・可能（デキル）'),
  createGrammarQ('002', '未然形接続', 'す・さす・しむ', '使役・尊敬', '使役（セル・サセル）・尊敬（お…ニナル・ナサル）'),
  createGrammarQ('003', '未然形接続', 'ず', '打消', '打消（ナイ）'),
  createGrammarQ('004', '未然形接続', 'じ', '打消推量・打消意志', '打消推量（ナイダロウ・マイ）・打消意志（ナイツモリダ・マイ）'),
  createGrammarQ('005', '未然形接続', 'む・むず', '推量・意志・適当・勧誘・仮定・婉曲', '推量（ダロウ）・意志（ウ・ヨウ）・適当・勧誘（ガヨイ・テハドウダ）・仮定・婉曲（トシタラ・ヨウナ）'),
  createGrammarQ('006', '未然形接続', 'まし', '反実仮想・実現不可能な希望・ためらいの意志', '反実仮想（モシ…タラ…ダロウニ）・実現不可能な希望（…ナラヨカッタノニ）・ためらいの意志（…シヨウカシラ）'),
  createGrammarQ('007', '未然形接続', 'まほし', '希望', '希望（タイ）'),

  createGrammarQ('008', '連用形接続', 'き', '過去', '過去（タ）'),
  createGrammarQ('009', '連用形接続', 'けり', '過去・詠嘆', '過去（タ・タソウダ）・詠嘆（タナア・コトヨ）'),
  createGrammarQ('010', '連用形接続', 'つ・ぬ', '完了・強意・並列', '完了（タ・テシマウ）・強意（きっと…スル）・並列（タリ…タリ）'),
  createGrammarQ('011', '連用形接続', 'たり', '完了・存続', '完了（タ）・存続（テイル・テアル）'),
  createGrammarQ('012', '連用形接続', 'けむ', '過去推量・過去の原因推量・過去の伝聞・婉曲', '過去推量（タダロウ）・過去の原因推量（ドウシテ…タノダロウ）・過去の伝聞（タトカいう）・婉曲'),
  createGrammarQ('013', '連用形接続', 'たし', '希望', '希望（タイ）'),

  createGrammarQ('014', '終止形接続', 'らむ', '現在推量・現在の原因推量・伝聞・婉曲', '現在推量（今ゴロハ…テイルダロウ）・現在の原因推量（ドウシテ…テイルノダロウ）・伝聞（トカいう）・婉曲（ヨウナ）'),
  createGrammarQ('015', '終止形接続', 'めり', '推定・婉曲', '推定（ヨウダ・ニ見エル）・婉曲（ヨウダ・トカいう風ダ）'),
  createGrammarQ('016', '終止形接続', 'らし', '推定', '推定（ラシイ・ニチガイナイ）'),
  createGrammarQ('017', '終止形接続', 'べし', '推量・意志・可能・当然・義務・命令・適当・勧誘', '推量（ダロウ）・意志（ヨウ）・可能（デキル）・当然・義務（ハズダ）・命令（セヨ）・適当・勧誘（ガヨイ）'),
  createGrammarQ('018', '終止形接続', 'まじ', '打消推量・打消意志・不可能・不適当・禁止', '打消推量（ナイダロウ）・打消意志（ナイツモリダ）・不可能（デキソウモナイ）・不適当・禁止（ナイホウガヨイ・テハナラナイ）'),
  createGrammarQ('019', '終止形接続', 'なり', '伝聞・推定', '伝聞（聞クトコロニヨルト…ソウダ）・推定（音ガ・声ガ…スル）'),

  createGrammarQ('020', '体言・連体形接続', 'なり', '断定・所在・存在', '断定（ダ・デアル）・所在・存在（ニイル・ニアル）'),
  createGrammarQ('021', '体言接続', 'たり', '断定', '断定（ダ・デアル）'),
  createGrammarQ('022', 'サ変未然・四段已然接続', 'り', '完了・存続', '完了（タ）・存続（テイル・テアル）'),
  createGrammarQ('023', '連体形・体言等接続', 'ごとし', '比況・例示', '比況（ノヨウダ）・例示（ノヨウナ）'),
];
