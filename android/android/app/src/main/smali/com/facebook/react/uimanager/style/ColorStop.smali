.class public final Lcom/facebook/react/uimanager/style/ColorStop;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private color:Ljava/lang/Integer;

.field private final position:Lcom/facebook/react/uimanager/LengthPercentage;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 17
    const/4 v0, 0x0

    const/4 v1, 0x3

    invoke-direct {p0, v0, v0, v1, v0}, Lcom/facebook/react/uimanager/style/ColorStop;-><init>(Ljava/lang/Integer;Lcom/facebook/react/uimanager/LengthPercentage;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Ljava/lang/Integer;Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lcom/facebook/react/uimanager/style/ColorStop;->color:Ljava/lang/Integer;

    iput-object p2, p0, Lcom/facebook/react/uimanager/style/ColorStop;->position:Lcom/facebook/react/uimanager/LengthPercentage;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Integer;Lcom/facebook/react/uimanager/LengthPercentage;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p4, :cond_0

    .line 5
    .line 6
    move-object p1, v0

    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    move-object p2, v0

    .line 12
    :cond_1
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/style/ColorStop;-><init>(Ljava/lang/Integer;Lcom/facebook/react/uimanager/LengthPercentage;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final getColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ColorStop;->color:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPosition()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/ColorStop;->position:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setColor(Ljava/lang/Integer;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/ColorStop;->color:Ljava/lang/Integer;

    .line 2
    .line 3
    return-void
.end method
