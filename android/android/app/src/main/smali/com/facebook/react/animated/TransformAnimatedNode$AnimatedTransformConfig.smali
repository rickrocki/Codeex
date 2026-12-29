.class final Lcom/facebook/react/animated/TransformAnimatedNode$AnimatedTransformConfig;
.super Lcom/facebook/react/animated/TransformAnimatedNode$TransformConfig;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/animated/TransformAnimatedNode;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "AnimatedTransformConfig"
.end annotation


# instance fields
.field private nodeTag:I

.field final synthetic this$0:Lcom/facebook/react/animated/TransformAnimatedNode;


# direct methods
.method public constructor <init>(Lcom/facebook/react/animated/TransformAnimatedNode;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/animated/TransformAnimatedNode$AnimatedTransformConfig;->this$0:Lcom/facebook/react/animated/TransformAnimatedNode;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/facebook/react/animated/TransformAnimatedNode$TransformConfig;-><init>(Lcom/facebook/react/animated/TransformAnimatedNode;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final getNodeTag()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/animated/TransformAnimatedNode$AnimatedTransformConfig;->nodeTag:I

    .line 2
    .line 3
    return p0
.end method

.method public final setNodeTag(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/animated/TransformAnimatedNode$AnimatedTransformConfig;->nodeTag:I

    .line 2
    .line 3
    return-void
.end method
