FROM eclipse-temurin:8-jre-alpine
ADD target/contrat-service.jar contrat-service.jar
EXPOSE 2222
ENTRYPOINT ["java", "-jar", "/contrat-service.jar"]
