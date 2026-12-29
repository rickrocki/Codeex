.class public interface abstract Lcom/google/mlkit/vision/barcode/BarcodeScanner;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/google/mlkit/vision/interfaces/Detector;
.implements Lc02;


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Lcom/google/mlkit/vision/interfaces/Detector<",
        "Ljava/util/List<",
        "Lcom/google/mlkit/vision/barcode/common/Barcode;",
        ">;>;",
        "Lc02;"
    }
.end annotation


# virtual methods
.method public abstract close()V
    .annotation runtime Lgz1;
        value = .enum Lwk1;->ON_DESTROY:Lwk1;
    .end annotation
.end method

.method public abstract synthetic getOptionalFeatures()[Lrq0;
.end method

.method public abstract process(Lcom/google/mlkit/vision/common/InputImage;)Ljv2;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/google/mlkit/vision/common/InputImage;",
            ")",
            "Ljv2;"
        }
    .end annotation
.end method

.method public abstract process(Lct1;)Ljv2;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lct1;",
            ")",
            "Ljv2;"
        }
    .end annotation
.end method
