
pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
                echo 'Source code downloaded successfully'
            }
        }

        stage('Check Node.js') {
            steps {
                bat 'node --version'
                bat 'npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Production Build') {
            steps {
                bat 'npm run build'
            }
        }
    }

    post {
        success {
            echo 'GrowMark production build completed successfully!'
        }

        failure {
            echo 'GrowMark build failed. Please check the console output.'
        }
    }
}
