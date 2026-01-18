import React, { useState, useRef } from 'react';
import { 
  HiMicrophone,
  HiStopCircle,
  HiPlay,
  HiXMark,
  HiSpeakerWave
} from 'react-icons/hi2';

const AudioGaragiste = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioRef = useRef(null);

  const startRecording = () => {
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        const chunks = [];

        mediaRecorder.ondataavailable = (e) => {
          chunks.push(e.data);
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          setAudioBlob(blob);
          const url = URL.createObjectURL(blob);
          setAudioUrl(url);
        };

        mediaRecorder.start();
        setIsRecording(true);
      })
      .catch(err => {
        console.error('Erreur d\'accès au microphone:', err);
        alert('Impossible d\'accéder au microphone. Vérifiez les permissions de votre navigateur.');
      });
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const deleteAudio = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioBlob(null);
    setAudioUrl(null);
  };

  const saveAudio = () => {
    if (audioBlob) {
      // Ici, on enverrait l'audio au backend
      alert('Description audio enregistrée avec succès !');
      console.log('Audio à envoyer:', audioBlob);
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Description audio
        </h1>
        <div className="w-24 h-1 bg-joyce-orange mb-4"></div>
        <p className="text-xl text-gray-600">
          Enregistrez une description vocale de votre garage pour mieux vous présenter aux clients
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-2">💡 Conseils pour votre enregistrement</h2>
          <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
            <li>Parlez clairement et à un rythme modéré</li>
            <li>Présentez votre garage : nom, localisation, spécialités</li>
            <li>Mentionnez vos points forts et services principaux</li>
            <li>Durée recommandée : 30 à 60 secondes</li>
          </ul>
        </div>

        {/* Zone d'enregistrement */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          {!audioUrl ? (
            <div className="space-y-6">
              {!isRecording ? (
                <>
                  <div className="text-center">
                    <div className="w-24 h-24 bg-joyce-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <HiMicrophone className="w-12 h-12 text-joyce-orange" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Aucun enregistrement
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Cliquez sur le bouton ci-dessous pour commencer l'enregistrement
                    </p>
                  </div>
                  <button
                    onClick={startRecording}
                    className="w-full bg-joyce-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3"
                  >
                    <HiMicrophone className="w-6 h-6" />
                    <span>Commencer l'enregistrement</span>
                  </button>
                </>
              ) : (
                <div className="text-center space-y-6">
                  <div className="relative">
                    <div className="w-32 h-32 bg-red-500/20 rounded-full flex items-center justify-center mx-auto animate-pulse">
                      <HiStopCircle className="w-16 h-16 text-red-500" />
                    </div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-20 h-20 bg-red-500 rounded-full animate-ping"></div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-red-600 mb-2">
                      Enregistrement en cours...
                    </h3>
                    <p className="text-gray-600 mb-4">Parlez maintenant</p>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-2 h-8 bg-red-500 rounded animate-pulse"></div>
                      <div className="w-2 h-12 bg-red-500 rounded animate-pulse delay-75"></div>
                      <div className="w-2 h-6 bg-red-500 rounded animate-pulse delay-150"></div>
                      <div className="w-2 h-10 bg-red-500 rounded animate-pulse delay-200"></div>
                      <div className="w-2 h-8 bg-red-500 rounded animate-pulse delay-300"></div>
                    </div>
                  </div>
                  <button
                    onClick={stopRecording}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-colors flex items-center justify-center space-x-3"
                  >
                    <HiStopCircle className="w-6 h-6" />
                    <span>Arrêter l'enregistrement</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HiSpeakerWave className="w-12 h-12 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Enregistrement terminé
                </h3>
                <p className="text-gray-600 mb-4">
                  Écoutez votre description avant de l'enregistrer
                </p>
              </div>

              {/* Lecteur audio */}
              <div className="bg-gray-50 rounded-lg p-6">
                <audio
                  ref={audioRef}
                  controls
                  src={audioUrl}
                  className="w-full"
                >
                  Votre navigateur ne supporte pas l'élément audio.
                </audio>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={saveAudio}
                  className="flex-1 bg-joyce-orange hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <HiPlay className="w-5 h-5" />
                  <span>Enregistrer cette description</span>
                </button>
                <button
                  onClick={deleteAudio}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <HiXMark className="w-5 h-5" />
                  <span>Supprimer et réenregistrer</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Description actuelle (si existe) */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Description audio actuelle
          </h3>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-gray-600 mb-4">Aucune description audio enregistrée</p>
            <p className="text-sm text-gray-500">
              Enregistrez une description pour qu'elle apparaisse ici
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioGaragiste;
