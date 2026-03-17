FROM nginx:alpine
 
COPY src /usr/share/nginx/html/src
COPY styles /usr/share/nginx/html/styles
COPY index.html /usr/share/nginx/html/index.html

EXPOSE 80
 