.class public final Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;
.super Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Dimensions"
.end annotation


# instance fields
.field private final x:Lcom/facebook/react/uimanager/LengthPercentage;

.field private final y:Lcom/facebook/react/uimanager/LengthPercentage;


# direct methods
.method public constructor <init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-direct {p0, v0}, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->x:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 12
    .line 13
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->y:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final getX()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->x:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getY()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->y:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method
