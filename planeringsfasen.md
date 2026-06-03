# Inlämning 1 - Planeringsfasen

Hotmodellering:

Det som är värdefullt i vår app är Meddelanden och användarnas lösenord och personuppgifter.
Hot och risker som finns här är att:


Att fel person kan missbruka funktionerna i appen, att obehöriga får åtkomst
Att det inte finns någon ordbegränsning för meddelanden och att allt sparas direkt i databasen.
att vem som helst kan ändra i meddelanden som finns och att då obehöriga kan ändra i informationen.
Att det finns information om inloggning och registrering i frontend vilket gör informationen lättare att utnyttja för utomstående.
Att det inte finns kodkontroller och att systemet inte har testats av någon annan utanför organisationen, och då upptäcker vi heller inte vilka brister vi har.


Därför tänker jag här att Browsern blir en 0 eftersom vi inte är ansvariga för den. Frontend satte jag som en trea eftersom att det är här användare tar sig in om de får fel behörigheter och utger sig för att vara användare.
Backend/Express & API satte jag som en 4 eftersom att det är där hotaktörer ta sig in via om de exempelvis vill komma åt frontend och här kanske det också finns mer information om inloggning och användare med höga behörigheter.
Databasen satte jag som en 5 eftersom det är här alla lösenord, personuppgifter, meddelandehistorik samlas och om en utomstående kommer åt detta innebär ju det att det kan läcka ut.


Utifrån Estrid modellen har jag tänkt såhär:


E - Backend & Databas - det är här utomstående användare kan ta sig in och få för höga behörigheter
S - Spoofing kan ske i Frontend, eftersom det är här en utomstående kan låtsas vara en annan användare än den är, och användaren tar sig också in via backend.
T - Gäller i alla delar - data kan bli manipulerad i både browser, frontend, backend och Databasen
R - Gäller i backend och databasen, eftersom det i backend kan finnas brister i hur säkra inloggningsuppgifterna är mellan olika personer, vilket också sparas i databasen.
I - Detta kan vi sätta på alla delar, eftersom det finns information i alla delar som kan läcka ut.
D - Försvinner åtkomsten till appen påverkar det frontend, vi kommer inte in i appen, och därmed blir också backend och databas överbelastade.


De säkerhetskraven jag har gjort för appen är:


1. Användaren ska kunna redigera sina egna meddelanden, men inte andras, och det ska finnas en ordbegränsning på meddelanden.
2. Att trafiken i databasen är krypterad så att endast behöriga kan komma åt uppgifter i databasen
3. Det som kommer in i backend utifrån från användaren måste kontrolleras.
4. Användarkonton ska vara skyddade med autentisering för att obehöriga inte ska kunna få åtkomst till meddelanden.
