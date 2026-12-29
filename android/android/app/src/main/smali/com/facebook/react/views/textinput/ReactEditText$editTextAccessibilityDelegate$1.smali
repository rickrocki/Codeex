.class public final Lcom/facebook/react/views/textinput/ReactEditText$editTextAccessibilityDelegate$1;
.super Lcom/facebook/react/uimanager/ReactAccessibilityDelegate;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/views/textinput/ReactEditText;-><init>(Landroid/content/Context;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/facebook/react/views/textinput/ReactEditText;


# direct methods
.method public constructor <init>(Lcom/facebook/react/views/textinput/ReactEditText;ZI)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/textinput/ReactEditText$editTextAccessibilityDelegate$1;->this$0:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate;-><init>(Landroid/view/View;ZI)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public performAccessibilityAction(Landroid/view/View;ILandroid/os/Bundle;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/16 v0, 0x10

    .line 5
    .line 6
    if-ne p2, v0, :cond_2

    .line 7
    .line 8
    iget-object p1, p0, Lcom/facebook/react/views/textinput/ReactEditText$editTextAccessibilityDelegate$1;->this$0:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 9
    .line 10
    invoke-virtual {p1}, Lo8;->getText()Landroid/text/Editable;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    if-eqz p1, :cond_1

    .line 15
    .line 16
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    if-lez p1, :cond_0

    .line 21
    .line 22
    iget-object p2, p0, Lcom/facebook/react/views/textinput/ReactEditText$editTextAccessibilityDelegate$1;->this$0:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 23
    .line 24
    invoke-virtual {p2, p1}, Landroid/widget/EditText;->setSelection(I)V

    .line 25
    .line 26
    .line 27
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/views/textinput/ReactEditText$editTextAccessibilityDelegate$1;->this$0:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 28
    .line 29
    invoke-static {p0}, Lcom/facebook/react/views/textinput/ReactEditText;->access$requestFocusProgrammatically(Lcom/facebook/react/views/textinput/ReactEditText;)Z

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    return p0

    .line 34
    :cond_1
    const-string p0, "Required value was null."

    .line 35
    .line 36
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    const/4 p0, 0x0

    .line 40
    return p0

    .line 41
    :cond_2
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate;->performAccessibilityAction(Landroid/view/View;ILandroid/os/Bundle;)Z

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    return p0
.end method
