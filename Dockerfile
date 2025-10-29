# Use official Nginx image on alpine distro
FROM nginx:alpine

# Remove default Nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy your built React app to Nginx's web directory
COPY dist/ /usr/share/nginx/html

# Copy custom Nginx config (optional)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy SSL certs if generated (optional)
# NOTE: Create a self-signed certificate before and store it in root folder under `ssl/`)
COPY ssl/ /etc/nginx/ssl/

# Expose port 80 (HTTP) or 443 (HTTPS)
#EXPOSE 80
EXPOSE 443

# Start Nginx (IMP: `daemon off`: Not to run as background service)
CMD ["nginx", "-g", "daemon off;"]