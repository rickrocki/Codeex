.class public final Lcom/facebook/react/uimanager/drawable/BorderDrawable$invalidatingAndPathChange$1;
.super Ljx1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/uimanager/drawable/BorderDrawable;->invalidatingAndPathChange(Ljava/lang/Object;)Lza2;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljx1;"
    }
.end annotation


# instance fields
.field final synthetic this$0:Lcom/facebook/react/uimanager/drawable/BorderDrawable;


# direct methods
.method public constructor <init>(Ljava/lang/Object;Lcom/facebook/react/uimanager/drawable/BorderDrawable;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;",
            "Lcom/facebook/react/uimanager/drawable/BorderDrawable;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p2, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable$invalidatingAndPathChange$1;->this$0:Lcom/facebook/react/uimanager/drawable/BorderDrawable;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Ljx1;-><init>(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public afterChange(Lqj1;Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lqj1;",
            "TT;TT;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p2, p3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    if-nez p1, :cond_0

    .line 9
    .line 10
    iget-object p1, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable$invalidatingAndPathChange$1;->this$0:Lcom/facebook/react/uimanager/drawable/BorderDrawable;

    .line 11
    .line 12
    const/4 p2, 0x1

    .line 13
    invoke-static {p1, p2}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->access$setNeedUpdatePath$p(Lcom/facebook/react/uimanager/drawable/BorderDrawable;Z)V

    .line 14
    .line 15
    .line 16
    iget-object p0, p0, Lcom/facebook/react/uimanager/drawable/BorderDrawable$invalidatingAndPathChange$1;->this$0:Lcom/facebook/react/uimanager/drawable/BorderDrawable;

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/drawable/BorderDrawable;->invalidateSelf()V

    .line 19
    .line 20
    .line 21
    :cond_0
    return-void
.end method
