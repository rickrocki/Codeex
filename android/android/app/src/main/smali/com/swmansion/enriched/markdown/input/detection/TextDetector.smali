.class public interface abstract Lcom/swmansion/enriched/markdown/input/detection/TextDetector;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public abstract processWord(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/input/detection/WordResult;)V
.end method

.method public abstract refreshStyling(Landroid/text/Spannable;)V
.end method

.method public abstract transientFormattingRanges(Landroid/text/Spannable;)Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Spannable;",
            ")",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;"
        }
    .end annotation
.end method
