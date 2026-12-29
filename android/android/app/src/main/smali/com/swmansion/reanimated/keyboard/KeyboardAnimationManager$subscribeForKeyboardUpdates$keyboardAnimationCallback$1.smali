.class final synthetic Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager$subscribeForKeyboardUpdates$keyboardAnimationCallback$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/reanimated/keyboard/NotifyAboutKeyboardChangeFunction;
.implements Loz0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;->subscribeForKeyboardUpdates(Lcom/swmansion/reanimated/keyboard/KeyboardWorkletWrapper;ZZ)I
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1018
    name = null
.end annotation


# instance fields
.field final synthetic $tmp0:Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;


# direct methods
.method public constructor <init>(Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager$subscribeForKeyboardUpdates$keyboardAnimationCallback$1;->$tmp0:Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final call()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager$subscribeForKeyboardUpdates$keyboardAnimationCallback$1;->$tmp0:Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;->notifyAboutKeyboardChange()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final equals(Ljava/lang/Object;)Z
    .locals 1

    .line 1
    instance-of v0, p1, Lcom/swmansion/reanimated/keyboard/NotifyAboutKeyboardChangeFunction;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    instance-of v0, p1, Loz0;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-interface {p0}, Loz0;->getFunctionDelegate()Ldz0;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p1, Loz0;

    .line 14
    .line 15
    invoke-interface {p1}, Loz0;->getFunctionDelegate()Ldz0;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    return p0

    .line 24
    :cond_0
    const/4 p0, 0x0

    .line 25
    return p0
.end method

.method public final getFunctionDelegate()Ldz0;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ldz0;"
        }
    .end annotation

    .line 1
    new-instance v0, Lrz0;

    .line 2
    .line 3
    iget-object v2, p0, Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager$subscribeForKeyboardUpdates$keyboardAnimationCallback$1;->$tmp0:Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;

    .line 4
    .line 5
    const-string v5, "notifyAboutKeyboardChange()V"

    .line 6
    .line 7
    const/4 v6, 0x0

    .line 8
    const/4 v1, 0x0

    .line 9
    const-class v3, Lcom/swmansion/reanimated/keyboard/KeyboardAnimationManager;

    .line 10
    .line 11
    const-string v4, "notifyAboutKeyboardChange"

    .line 12
    .line 13
    invoke-direct/range {v0 .. v6}, Lqz0;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;I)V

    .line 14
    .line 15
    .line 16
    return-object v0
.end method

.method public final hashCode()I
    .locals 0

    .line 1
    invoke-interface {p0}, Loz0;->getFunctionDelegate()Ldz0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method
