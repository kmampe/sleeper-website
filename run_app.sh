kill -9 $(lsof -t -i:8080)
python3 -m http.server 8080