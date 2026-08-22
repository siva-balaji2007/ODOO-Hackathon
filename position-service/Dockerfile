FROM eclipse-temurin:8-jre-alpine
ADD target/position-service.jar position-service.jar
EXPOSE 3333
ENTRYPOINT ["java", "-jar", "/position-service.jar"]
