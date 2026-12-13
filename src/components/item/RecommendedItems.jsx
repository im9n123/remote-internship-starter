import { faShoppingBag, faTableCells } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import axios from "axios";
import Skeleton from "../ui/Skeleton";

export default function RecommendedItems({ collectionId, currentItemId }) {
  const [loading, setLoading] = useState(true);
  const [recData, setRecData] = useState([]);

  useEffect(() => {
    async function fetchRecItems() {
      const { data } = await axios.get(
        `https://remote-internship-api-production.up.railway.app/collection/${collectionId}`,
      );
      console.log(data);
      setRecData(data.data.items);
      setLoading(false);
    }
    fetchRecItems();
  }, [collectionId]);

  return (
    <section id="recommended-items">
      <div className="container">
        <div className="row recommended-items__row">
          <div className="recommended-items__wrapper">
            {loading ? (
              <>
                <div className="recommended-items__header">
                  <h3 className="recommended-items__header__title">
                    <Skeleton width="250px" height="24px" />
                  </h3>
                </div>
                <div className="recommended-items__body">
                  <Swiper
                    modules={[Navigation, Pagination]}
                    slidesPerView={6}
                    spaceBetween={16}
                    loop={true}
                    navigation
                    breakpoints={{
                      0: {
                        slidesPerView: 1,
                      },

                      520: {
                        slidesPerView: 2,
                      },
                      685: {
                        slidesPerView: 3,
                      },
                      1024: {
                        slidesPerView: 4,
                      },
                      1200: {
                        slidesPerView: 5,
                      },
                      1600: {
                        slidesPerView: 6,
                      },
                    }}
                  >
                    {Array.from({ length: 6 }).map((__, index) => (
                      <SwiperSlide key={index}>
                        <figure className="item__img__wrapper">
                          <Skeleton width="266.33px" height="266.33px" />
                        </figure>
                        <div className="item__details">
                          <span className="item__details__name">
                            <Skeleton width="85px" height="14px" />
                          </span>
                          <span className="item__details__price">
                            <Skeleton width="75px" height="14px" />
                          </span>
                          <span className="item__details__last-sale">
                            <Skeleton width="120px" height="14px" />
                          </span>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
                <div className="recommended-items__footer">
                  <div className="recommended-items__footer__button">
                    <Skeleton width="160px" height="48px"/>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="recommended-items__header">
                  <FontAwesomeIcon icon={faTableCells} />
                  <h3 className="recommended-items__header__title">
                    More from this collection
                  </h3>
                </div>
                <div className="recommended-items__body">
                  <Swiper
                    modules={[Navigation, Pagination]}
                    slidesPerView={6}
                    spaceBetween={16}
                    loop={true}
                    navigation
                    breakpoints={{
                      0: {
                        slidesPerView: 1,
                      },

                      520: {
                        slidesPerView: 2,
                      },
                      685: {
                        slidesPerView: 3,
                      },
                      1024: {
                        slidesPerView: 4,
                      },
                      1200: {
                        slidesPerView: 5,
                      },
                      1600: {
                        slidesPerView: 6,
                      },
                    }}
                  >
                    {recData
                      ?.filter((item) => item.itemId !== currentItemId)
                      .map((item, index) => (
                        <SwiperSlide>
                          <div className="item-column__recItems">
                            <Link
                              to={`/item/${item.itemId}`}
                              key={index}
                              className="item"
                            >
                              <figure className="item__img__wrapper">
                                <img
                                  src={item?.imageLink}
                                  alt=""
                                  className="item__img"
                                />
                              </figure>
                              <div className="item__details">
                                <span className="item__details__name">
                                  {item?.title}
                                </span>
                                <span className="item__details__price">
                                  {item?.price} ETH
                                </span>
                                <span className="item__details__last-sale">
                                  {" "}
                                  Last Sale:
                                  {item?.lastSale} ETH
                                </span>
                              </div>
                              <div className="item__see-more">
                                <button className="item__see-more__button">
                                  See More
                                </button>
                                <div className="item__see-more__icon">
                                  <FontAwesomeIcon icon={faShoppingBag} />
                                </div>
                              </div>
                            </Link>
                          </div>
                        </SwiperSlide>
                      ))}
                  </Swiper>
                </div>
                <div className="recommended-items__footer">
                  <Link
                    to={`/collection/${collectionId}`}
                    className="recommended-items__footer__button"
                  >
                    View Collection
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
