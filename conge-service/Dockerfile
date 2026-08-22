FROM eclipse-temurin:8-jre-alpine
ADD target/conge-service.jar conge-service.jar
EXPOSE 5555
ENTRYPOINT ["java", "-jar", "/conge-service.jar"]
