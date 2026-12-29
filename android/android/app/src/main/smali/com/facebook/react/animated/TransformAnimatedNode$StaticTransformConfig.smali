.class final Lcom/facebook/react/animated/TransformAnimatedNode$StaticTransformConfig;
.super Lcom/facebook/react/animated/TransformAnimatedNode$TransformConfig;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/animated/TransformAnimatedNode;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "StaticTransformConfig"
.end annotation


# instance fields
.field final synthetic this$0:Lcom/facebook/react/animated/TransformAnimatedNode;

.field private value:D


# direct methods
.method public constructor <init>(Lcom/facebook/react/animated/TransformAnimatedNode;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/animated/TransformAnimatedNode$StaticTransformConfig;->this$0:Lcom/facebook/react/animated/TransformAnimatedNode;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/facebook/react/animated/TransformAnimatedNode$TransformConfig;-><init>(Lcom/facebook/react/animated/TransformAnimatedNode;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final getValue()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/animated/TransformAnimatedNode$StaticTransformConfig;->value:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final setValue(D)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/facebook/react/animated/TransformAnimatedNode$StaticTransformConfig;->value:D

    .line 2
    .line 3
    return-void
.end method
