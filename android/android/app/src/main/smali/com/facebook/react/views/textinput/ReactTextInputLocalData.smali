.class public final Lcom/facebook/react/views/textinput/ReactTextInputLocalData;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final breakStrategy:I

.field private final inputType:I

.field private final maxLines:I

.field private final minLines:I

.field private final placeholder:Ljava/lang/CharSequence;

.field private final text:Landroid/text/SpannableStringBuilder;

.field private final textSize:F


# direct methods
.method public constructor <init>(Landroid/widget/EditText;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Landroid/text/SpannableStringBuilder;

    .line 8
    .line 9
    invoke-virtual {p1}, Landroid/widget/EditText;->getText()Landroid/text/Editable;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-direct {v0, v1}, Landroid/text/SpannableStringBuilder;-><init>(Ljava/lang/CharSequence;)V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->text:Landroid/text/SpannableStringBuilder;

    .line 17
    .line 18
    invoke-virtual {p1}, Landroid/widget/TextView;->getTextSize()F

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iput v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->textSize:F

    .line 23
    .line 24
    invoke-virtual {p1}, Landroid/widget/TextView;->getMinLines()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iput v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->minLines:I

    .line 29
    .line 30
    invoke-virtual {p1}, Landroid/widget/TextView;->getMaxLines()I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iput v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->maxLines:I

    .line 35
    .line 36
    invoke-virtual {p1}, Landroid/widget/TextView;->getInputType()I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iput v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->inputType:I

    .line 41
    .line 42
    invoke-virtual {p1}, Landroid/widget/TextView;->getBreakStrategy()I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iput v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->breakStrategy:I

    .line 47
    .line 48
    invoke-virtual {p1}, Landroid/widget/TextView;->getHint()Ljava/lang/CharSequence;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    iput-object p1, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->placeholder:Ljava/lang/CharSequence;

    .line 53
    .line 54
    return-void
.end method


# virtual methods
.method public final apply(Landroid/widget/EditText;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->text:Landroid/text/SpannableStringBuilder;

    .line 5
    .line 6
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 7
    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    iget v1, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->textSize:F

    .line 11
    .line 12
    invoke-virtual {p1, v0, v1}, Landroid/widget/TextView;->setTextSize(IF)V

    .line 13
    .line 14
    .line 15
    iget v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->minLines:I

    .line 16
    .line 17
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->setMinLines(I)V

    .line 18
    .line 19
    .line 20
    iget v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->maxLines:I

    .line 21
    .line 22
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->setMaxLines(I)V

    .line 23
    .line 24
    .line 25
    iget v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->inputType:I

    .line 26
    .line 27
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->setInputType(I)V

    .line 28
    .line 29
    .line 30
    iget-object v0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->placeholder:Ljava/lang/CharSequence;

    .line 31
    .line 32
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->setHint(Ljava/lang/CharSequence;)V

    .line 33
    .line 34
    .line 35
    iget p0, p0, Lcom/facebook/react/views/textinput/ReactTextInputLocalData;->breakStrategy:I

    .line 36
    .line 37
    invoke-virtual {p1, p0}, Landroid/widget/TextView;->setBreakStrategy(I)V

    .line 38
    .line 39
    .line 40
    return-void
.end method
