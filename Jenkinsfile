
pipeline {
    agent any

    environment {
        IMAGE_NAME = 'my-devops-app'
        CONTAINER_NAME = 'my-devops-container'
    }

    stages {

        stage('Build') {
            steps {
                echo 'Building Docker image...'

                sh 'docker build -t my-devops-app:${BUILD_NUMBER} .'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing application...'

                sh 'docker run --rm --entrypoint npm my-devops-app:${BUILD_NUMBER} test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application...'

                sh 'docker rm -f my-devops-container || true'

                sh 'docker run -d --name my-devops-container -p 3001:3000 my-devops-app:${BUILD_NUMBER}'
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD Pipeline failed. Check the console output.'
        }
    }
}
