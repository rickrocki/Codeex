.class public abstract Lcom/facebook/react/animated/AnimationDriver;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public animatedValue:Lcom/facebook/react/animated/ValueAnimatedNode;

.field public endCallback:Lcom/facebook/react/bridge/Callback;

.field public hasFinished:Z

.field public id:I


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public resetConfig(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/facebook/react/bridge/JSApplicationCausedNativeException;

    .line 5
    .line 6
    const-string p1, "Animation config for AnimationDriver cannot be reset"

    .line 7
    .line 8
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/JSApplicationCausedNativeException;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public abstract runAnimationStep(J)V
.end method
