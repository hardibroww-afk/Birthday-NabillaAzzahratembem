function initQuiz(){
  const qna=[
    {q:"Apa warna favorit Nabilla?",a:"Pink"},
    {q:"Tanggal lahir Hardi?",a:"21 Agustus 2004"},
    {q:"Siapa yang paling sayang Nabilla?",a:"Hardi"},
    {q:"Jika ن mati bertemu ب Hkmnya Iqlab, kalo aku ketemu kamu hkmnya apa?",a:"Ijab Kabul"},
    {q:"Kalau dipisahkan jarak, disatukan oleh?",a:"Akad"},
    {q:"Kalo disuruh pilih antara udara sama kamu, aku pilih mana?",a:"Ya aku pilih kamu… soalnya tanpa kamu aku ga bisa bernapas juga kok"},
    {q:"Apa persamaan kamu sama kopi?",a:"Dua-duanya bikin aku melek"},
    {q:"Sosis sosis apa yang ada mayonesnya?",a:"Kontol"},
    {q:"Gunung apa yang indah?",a:"Gunung Kembar"},
    {q:"Sosis apa yang enak?",a:"Sosise kamu"},
    {q:"I love you",a:"I love you more"},
    {q:"Tau nggak, kenapa aku suka banget sama kamu?",a:"Soalnya kamu itu kayak wifi, dekat kamu bikin hidupku full sinyal bahagia"}
  ];
  
  let div=document.getElementById('quiz');
  div.innerHTML="";
  
  qna.forEach(item=>{
    let p=document.createElement('p');
    p.innerText=item.q;
    
    let inp=document.createElement('input');
    inp.onchange=()=>{
      if(inp.value.toLowerCase()==item.a.toLowerCase()){
        inp.style.background='lightgreen';
      }else{
        inp.style.background='pink';
      }
    };
    
    div.appendChild(p);
    div.appendChild(inp);
  });
}
