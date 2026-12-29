.class public final Lcom/facebook/react/uimanager/style/BackgroundSize$LengthPercentageAuto;
.super Lcom/facebook/react/uimanager/style/BackgroundSize;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/uimanager/style/BackgroundSize;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "LengthPercentageAuto"
.end annotation


# instance fields
.field private final lengthPercentage:Lcom/facebook/react/uimanager/style/BackgroundSizeLengthPercentage;


# direct methods
.method public constructor <init>(Lcom/facebook/react/uimanager/style/BackgroundSizeLengthPercentage;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-direct {p0, v0}, Lcom/facebook/react/uimanager/style/BackgroundSize;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 6
    .line 7
    .line 8
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BackgroundSize$LengthPercentageAuto;->lengthPercentage:Lcom/facebook/react/uimanager/style/BackgroundSizeLengthPercentage;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final getLengthPercentage()Lcom/facebook/react/uimanager/style/BackgroundSizeLengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BackgroundSize$LengthPercentageAuto;->lengthPercentage:Lcom/facebook/react/uimanager/style/BackgroundSizeLengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method
