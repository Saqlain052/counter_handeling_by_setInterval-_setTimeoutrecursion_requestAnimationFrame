1- setInterval()

count ki value ko initialize kia =10
sb say pehlay setInterval() bnaya jiss mei 1000ms ka time rakha
and uss setInterval() ki specific ID ko timer k andar store kia
phir count ko print krwaya setInterval() k andar and phir count-- kr dia 
end pr condition lga kr k agr count ki value < 0 aati h to clearInterval(timer) krdo

2- setTimeout Recursion

count ki value ko initialize kia =10
sb say pehlay aik function bnaya countdown 
phir count ko print krwaya setInterval() k andar and phir count-- kr dia 
phir condition lgai k count ki value 0 say bari rhi jb tk , tb tk setTimeout mei countdown ko call kro and 1000ms k baad

3- requestAnimationFrame

yei node.js k liay nhi h yei browser k liay h , iss mei hum k frame change honay k time ko count ki value change krnay ka kehtay hein
count ki value ko initialize kia =10
aik last_count_change_time bnaya jo zero hi rakha initially
phir aik countdown function bnaya jiss mei current_time dia parameter
ab browser apnay hisaab say count ko change kray ga , aik second baad ni kray ga , ho skta h wo aik second k andar hi saray count ko print krwa day , to iss say hamari requirement puri nhi hogi
iss k liay hum nay condition lgai k agar current_time jo browser nay hi dena timestamp ko as an argument pass kr k , aagay dikhata huu , to uss current_time ko minus kia last_count_change_time say agr value >=1000ms aati h to count ko print kr k count-- krdo and uss current_time ko last_count_change_time k andar store krdo
ab aik or condition lgai k jb tk count ki value 0 say bari h yza equal h  tb tk requestAnimationFrame(countdown) chalta rhay ga , yaha pr countdown as a callback hua h requestAnimation frame k andar
or phir hum function ko call krein gay requestAnimationFrame(countdown ) likh kr , k currentTime ki value browser khud timestamp ko as an argument pass kr k dai ga


Comparison

setInterval: Simple hai
setTimeout recursion: Timing par zyada control deta hai, lekin callback execution time bhi cycle mein add hota hai.
requestAnimationFrame + timestamp: Browser animations ke liye sabse accurate visual timing; actual elapsed time calculate karta hai.


