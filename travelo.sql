-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : mar. 29 avr. 2025 à 12:50
-- Version du serveur : 10.4.27-MariaDB
-- Version de PHP : 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `travelo`
--

-- --------------------------------------------------------

--
-- Structure de la table `country`
--

CREATE TABLE `country` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `country`
--

INSERT INTO `country` (`id`, `name`) VALUES
(1, 'TUNISIA'),
(2, 'FRENCH'),
(3, 'ITALY'),
(52, 'ALGERIA'),
(53, 'TURKEY'),
(102, 'EGYPT');

-- --------------------------------------------------------

--
-- Structure de la table `country_seq`
--

CREATE TABLE `country_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `country_seq`
--

INSERT INTO `country_seq` (`next_val`) VALUES
(201);

-- --------------------------------------------------------

--
-- Structure de la table `hotel`
--

CREATE TABLE `hotel` (
  `id` int(11) NOT NULL,
  `city` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `star_rating` int(11) NOT NULL,
  `country_id` int(11) DEFAULT NULL,
  `chamber_count` int(11) NOT NULL,
  `phone_number` int(11) NOT NULL,
  `price_per_night` float NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `hotel`
--

INSERT INTO `hotel` (`id`, `city`, `location`, `name`, `star_rating`, `country_id`, `chamber_count`, `phone_number`, `price_per_night`, `image`, `description`) VALUES
(1, 'manouba', 'abou bakr raziiiii', 'saha beach', 3, 3, 1, 14785236, 5, '1745760136229_happy-cute-little-kid-girl-wake-up-169737451 (1).png', 'kyvjuyv'),
(2, 'rades', 'rades', 'hala walla', 5, 1, 0, 14785421, 15, '1745763208990_315649964_676964227146708_5240546336474387292_n.jpg', 'liughoiygbu');

-- --------------------------------------------------------

--
-- Structure de la table `hotel_seq`
--

CREATE TABLE `hotel_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `hotel_seq`
--

INSERT INTO `hotel_seq` (`next_val`) VALUES
(101);

-- --------------------------------------------------------

--
-- Structure de la table `reservation`
--

CREATE TABLE `reservation` (
  `id` int(11) NOT NULL,
  `reservation_date` datetime(6) DEFAULT NULL,
  `trip_id` int(11) DEFAULT NULL,
  `user_info_cin` varchar(255) DEFAULT NULL,
  `number_of_travellers` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `reservation`
--

INSERT INTO `reservation` (`id`, `reservation_date`, `trip_id`, `user_info_cin`, `number_of_travellers`) VALUES
(1, '2025-03-24 12:06:41.000000', 3, '12345678', 1),
(2, '2025-04-24 12:06:41.000000', 3, '12345679', 2),
(3, '2025-04-26 15:06:10.000000', 3, '12345679', 20),
(52, '2025-04-27 21:06:51.000000', 3, '12345679', 3),
(53, '2025-04-27 21:11:16.000000', 52, '00000000', 1),
(102, '2025-04-28 21:00:15.000000', 52, '12345679', 1);

-- --------------------------------------------------------

--
-- Structure de la table `reservation_seq`
--

CREATE TABLE `reservation_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `reservation_seq`
--

INSERT INTO `reservation_seq` (`next_val`) VALUES
(201),
(2),
(3);

-- --------------------------------------------------------

--
-- Structure de la table `trip`
--

CREATE TABLE `trip` (
  `id` int(11) NOT NULL,
  `depart_date` datetime(6) DEFAULT NULL,
  `return_date` datetime(6) DEFAULT NULL,
  `max_capacity` int(11) NOT NULL,
  `destination_id` int(11) DEFAULT NULL,
  `hotel_id` int(11) DEFAULT NULL,
  `discount` float NOT NULL,
  `price` float NOT NULL,
  `is_discounted` bit(1) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `trip`
--

INSERT INTO `trip` (`id`, `depart_date`, `return_date`, `max_capacity`, `destination_id`, `hotel_id`, `discount`, `price`, `is_discounted`, `image`, `description`) VALUES
(3, '2025-05-01 07:09:00.000000', '2025-05-10 01:03:00.000000', 45, 3, 1, 8, 2200.5, b'1', '1745840254141_beZADKfaVqePvVODLbhSo.png', 'a good trip'),
(52, '2025-03-08 12:50:00.000000', '2025-04-24 12:50:00.000000', 2, 2, 1, 0, 15, b'0', '1745752555171_isetImages.png', 'ytbvtv'),
(102, '2022-12-22 03:02:00.000000', '2023-02-02 03:02:00.000000', 15, 3, 1, 10, 1551, b'1', '1745764087966_happy-cute-little-kid-girl-wake-up-169737451 (1).png', 'iugo_yg');

-- --------------------------------------------------------

--
-- Structure de la table `trip_seq`
--

CREATE TABLE `trip_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `trip_seq`
--

INSERT INTO `trip_seq` (`next_val`) VALUES
(201);

-- --------------------------------------------------------

--
-- Structure de la table `user_info`
--

CREATE TABLE `user_info` (
  `cin` varchar(255) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `roles` varbinary(255) DEFAULT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `country` varchar(255) DEFAULT NULL,
  `phone_number` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `user_info`
--

INSERT INTO `user_info` (`cin`, `email`, `name`, `password`, `roles`, `first_name`, `last_name`, `address`, `country`, `phone_number`) VALUES
('00000000', 'yubg@iuv.iyrcv', NULL, '$2a$10$U0kw.h68oAZynAlAV/WS3OU1rvKrqBBbBZDNjoIxfSewEn39gn6bW', 0xaced0005737200116a6176612e7574696c2e48617368536574ba44859596b8b7340300007870770c000000023f400000000000017400045553455278, 'mehdi', 'kekli', 'hafsia', 'tunis', '00000000'),
('12345678', 'yfvytcfjty', 'hermi', '$2a$10$QD9Tytc0aScaVekTe9xCxeDPXedo6fIWOqDraxtRrlCHJAlo0h.we', 0xaced0005737200116a6176612e7574696c2e48617368536574ba44859596b8b7340300007870770c000000103f400000000000017400045553455278, NULL, NULL, NULL, NULL, NULL),
('12345679', 'yfvytcfjty', 'chelbi', '$2a$10$pXaOI.JYg8RH8WBdJkWY5uU1EGmhEVQtR7GQJM5ykjbfuFM5on.fy', 0xaced0005737200116a6176612e7574696c2e48617368536574ba44859596b8b7340300007870770c000000043f400000000000027400045553455274000541444d494e78, NULL, NULL, NULL, NULL, NULL),
('98765432', 'iubh@iuh', NULL, '$2a$10$3FUwa6VnfhEqRo7Nh6swxexU80dX5Sbo.uEZg0K5/bpzaE8qGAZ6y', 0xaced0005737200116a6176612e7574696c2e48617368536574ba44859596b8b7340300007870770c000000023f400000000000017400045553455278, 'user', 'user', 'uvtfrcrx', 'mml', '98765432');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `country`
--
ALTER TABLE `country`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `hotel`
--
ALTER TABLE `hotel`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK43si7ev4sdu9edo2y2uhkbi3q` (`country_id`);

--
-- Index pour la table `reservation`
--
ALTER TABLE `reservation`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKbnq7qaveg8wkoee526abhsykn` (`trip_id`),
  ADD KEY `FKi72jjq1gthwx14st585wac0rq` (`user_info_cin`);

--
-- Index pour la table `trip`
--
ALTER TABLE `trip`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK4y74euuk54qps69fah1fae0et` (`destination_id`),
  ADD KEY `FKkhwcup185gsdomglyb3bbi15d` (`hotel_id`);

--
-- Index pour la table `user_info`
--
ALTER TABLE `user_info`
  ADD PRIMARY KEY (`cin`);

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `hotel`
--
ALTER TABLE `hotel`
  ADD CONSTRAINT `FK43si7ev4sdu9edo2y2uhkbi3q` FOREIGN KEY (`country_id`) REFERENCES `country` (`id`);

--
-- Contraintes pour la table `reservation`
--
ALTER TABLE `reservation`
  ADD CONSTRAINT `FKbnq7qaveg8wkoee526abhsykn` FOREIGN KEY (`trip_id`) REFERENCES `trip` (`id`),
  ADD CONSTRAINT `FKi72jjq1gthwx14st585wac0rq` FOREIGN KEY (`user_info_cin`) REFERENCES `user_info` (`cin`);

--
-- Contraintes pour la table `trip`
--
ALTER TABLE `trip`
  ADD CONSTRAINT `FK4y74euuk54qps69fah1fae0et` FOREIGN KEY (`destination_id`) REFERENCES `country` (`id`),
  ADD CONSTRAINT `FKkhwcup185gsdomglyb3bbi15d` FOREIGN KEY (`hotel_id`) REFERENCES `hotel` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
