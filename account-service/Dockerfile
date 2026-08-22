FROM eclipse-temurin:8-jre-alpine
ADD target/account-service.jar account-service.jar
EXPOSE 8541
ENTRYPOINT ["java", "-jar", "/account-service.jar"]