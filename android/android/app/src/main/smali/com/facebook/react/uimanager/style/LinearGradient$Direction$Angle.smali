.class public final Lcom/facebook/react/uimanager/style/LinearGradient$Direction$Angle;
.super Lcom/facebook/react/uimanager/style/LinearGradient$Direction;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/uimanager/style/LinearGradient$Direction;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Angle"
.end annotation


# instance fields
.field private final angle:D


# direct methods
.method public constructor <init>(D)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lcom/facebook/react/uimanager/style/LinearGradient$Direction;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 3
    .line 4
    .line 5
    iput-wide p1, p0, Lcom/facebook/react/uimanager/style/LinearGradient$Direction$Angle;->angle:D

    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final getAngle()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/uimanager/style/LinearGradient$Direction$Angle;->angle:D

    .line 2
    .line 3
    return-wide v0
.end method
