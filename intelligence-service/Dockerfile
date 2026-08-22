FROM eclipse-temurin:8-jre-alpine
ADD target/intelligence-service.jar intelligence-service.jar
EXPOSE 8087
ENTRYPOINT ["java", "-jar", "/intelligence-service.jar"]
