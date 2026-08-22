FROM eclipse-temurin:8-jre-alpine
ADD target/leave-service.jar leave-service.jar
EXPOSE 8086
ENTRYPOINT ["java", "-jar", "/leave-service.jar"]
