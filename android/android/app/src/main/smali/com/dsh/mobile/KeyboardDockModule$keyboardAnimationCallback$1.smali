.class public final Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;
.super Lea3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/KeyboardDockModule;->keyboardAnimationCallback(Lcom/dsh/mobile/KeyboardDockModule$Dock;)Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $dock:Lcom/dsh/mobile/KeyboardDockModule$Dock;

.field final synthetic this$0:Lcom/dsh/mobile/KeyboardDockModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;->$dock:Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;->this$0:Lcom/dsh/mobile/KeyboardDockModule;

    .line 4
    .line 5
    invoke-direct {p0}, Lea3;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onEnd(Lla3;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;->this$0:Lcom/dsh/mobile/KeyboardDockModule;

    .line 5
    .line 6
    iget-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;->$dock:Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 7
    .line 8
    const/4 v1, 0x1

    .line 9
    invoke-static {p1, v0, v1}, Lcom/dsh/mobile/KeyboardDockModule;->access$applyNow(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Z)V

    .line 10
    .line 11
    .line 12
    iget-object v2, p0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;->this$0:Lcom/dsh/mobile/KeyboardDockModule;

    .line 13
    .line 14
    iget-object v3, p0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;->$dock:Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 15
    .line 16
    const/4 v6, 0x4

    .line 17
    const/4 v7, 0x0

    .line 18
    const-string v4, "insets"

    .line 19
    .line 20
    const/4 v5, 0x0

    .line 21
    invoke-static/range {v2 .. v7}, Lcom/dsh/mobile/KeyboardDockModule;->publishSettled$default(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public onProgress(Lhb3;Ljava/util/List;)Lhb3;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lhb3;",
            "Ljava/util/List<",
            "Lla3;",
            ">;)",
            "Lhb3;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p2, p0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;->$dock:Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 8
    .line 9
    invoke-virtual {p2}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->view()Landroid/view/View;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    if-eqz p2, :cond_0

    .line 14
    .line 15
    iget-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;->this$0:Lcom/dsh/mobile/KeyboardDockModule;

    .line 16
    .line 17
    iget-object p0, p0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;->$dock:Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 18
    .line 19
    invoke-static {v0, p2, p1}, Lcom/dsh/mobile/KeyboardDockModule;->access$keyboardHeightOf(Lcom/dsh/mobile/KeyboardDockModule;Landroid/view/View;Lhb3;)D

    .line 20
    .line 21
    .line 22
    move-result-wide v1

    .line 23
    invoke-static {v0, p0, v1, v2}, Lcom/dsh/mobile/KeyboardDockModule;->access$track(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 24
    .line 25
    .line 26
    :cond_0
    return-object p1
.end method

.method public onStart(Lla3;Lda3;)Lda3;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    return-object p2
.end method
