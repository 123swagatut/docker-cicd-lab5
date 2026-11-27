# Автоматическая сборка Docker-образа

Учебное приложение Express возвращает `Hello World` на порту 4000.

```powershell
npm.cmd ci
npm.cmd start
```

Для проверки контейнера в PowerShell выполните следующие команды.

```powershell
docker build -t docker-cicd-lab5:local .
docker run --rm -p 127.0.0.1:4000:4000 docker-cicd-lab5:local
```

Адрес проверки в браузере `http://127.0.0.1:4000/`.

GitHub Actions запускается при отправке коммита в `main` или вручную через **Run workflow**. Сборка запускает контейнер и проверяет ответ HTTP. Для публикации создайте в настройках репозитория два секрета Actions.

- `DOCKERHUB_USERNAME` — Docker ID.
- `DOCKERHUB_TOKEN` — токен Docker Hub с правом записи.

С этими секретами workflow публикует образ `<docker-id>/docker-cicd-lab5:latest`.
