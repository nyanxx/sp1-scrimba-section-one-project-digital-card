# Self-Signed SSL Certificate Using OpenSSL

In your project's root directory -

```shell
mkdir ssl
```

>[!NOTE] Make sure you have `openssl` installed on your system! - do `where.exe openssl` (Windows) or `which openssl` (Linux)

```shell
openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout ssl/selfsigned.key -out ssl/selfsigned.crt
```

